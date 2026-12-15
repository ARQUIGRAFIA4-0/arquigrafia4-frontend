import { ref, computed } from "vue";
import { defineStore } from "pinia";
import { useAuthStore } from "@/store/auth";
import {
  fetchNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  fetchNotificationPreferences,
  saveNotificationPreferences,
} from "@/services/notifications";

/**
 * Estado da central de notificações do usuário logado: a lista (em páginas
 * de 20), o total de não lidas (para o badge do cabeçalho) e as preferências
 * de e-mail.
 */
export const useNotificationsStore = defineStore("notifications", () => {
  const authStore = useAuthStore();

  const items = ref([]);
  // idle → nunca carregou; loading → primeira carga; ready; error.
  const status = ref("idle");
  const isRefreshing = ref(false);

  // Vem do servidor: conta também as não lidas das páginas não carregadas.
  const unreadCount = ref(0);
  const page = ref(1);
  const hasMore = ref(false);
  const isLoadingMore = ref(false);
  const loadMoreFailed = ref(false);

  const preferences = ref(null);

  // Token que a API recusou (401). Enquanto for o token atual, a sessão está
  // vencida e o sino não atualiza sozinho; ao entrar de novo o token muda e a
  // atualização volta.
  const rejectedToken = ref(null);
  const isSessionExpired = computed(
    () => !!rejectedToken.value && rejectedToken.value === authStore.accessToken,
  );

  function noteSessionExpired(error) {
    if (error?.response?.status === 401) {
      rejectedToken.value = authStore.accessToken;
    }
  }

  // Marcar como lida muda a lista na tela antes da resposta. Uma busca que
  // começou antes disso traz os dados antigos e desfaria a marcação: por isso
  // cada marcação muda a versão, e a busca de uma versão anterior é descartada
  // (e refeita quando as marcações terminam).
  let mutationVersion = 0;
  let mutationsInFlight = 0;
  // Muda ao sair da conta: respostas pendentes do usuário anterior são ignoradas.
  let session = 0;
  let reloadAfterMutations = false;

  async function mutate(change) {
    mutationVersion += 1;
    mutationsInFlight += 1;
    try {
      return await change();
    } finally {
      mutationsInFlight -= 1;
      mutationVersion += 1;
      if (mutationsInFlight === 0 && reloadAfterMutations) {
        reloadAfterMutations = false;
        load();
      }
    }
  }

  // Se a busca ficou velha: refaz agora, ou quando as marcações terminarem.
  function isStale(version) {
    if (version === mutationVersion) return false;
    if (mutationsInFlight > 0) reloadAfterMutations = true;
    return true;
  }

  const sortedItems = computed(() =>
    [...items.value].sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at),
    ),
  );
  const unreadItems = computed(() =>
    sortedItems.value.filter((n) => !n.read_at),
  );

  /**
   * Carrega a primeira página. Nas recargas a lista atual continua na tela
   * até a nova chegar (sem piscar o estado de carregamento).
   */
  async function load() {
    if (status.value === "ready") {
      isRefreshing.value = true;
    } else {
      status.value = "loading";
    }

    const version = mutationVersion;
    const currentSession = session;
    try {
      const result = await fetchNotifications(authStore.authHeader);
      if (currentSession !== session) return;
      if (isStale(version)) {
        if (mutationsInFlight === 0) return await load();
        return;
      }
      items.value = result.items;
      unreadCount.value = result.unreadCount;
      page.value = result.page;
      hasMore.value = result.hasMore;
      loadMoreFailed.value = false;
      status.value = "ready";
    } catch (error) {
      console.error("Erro ao carregar notificações:", error);
      if (currentSession === session) noteSessionExpired(error);
      if (status.value !== "ready") status.value = "error";
    } finally {
      isRefreshing.value = false;
    }
  }

  /** Próxima página, no fim da lista. Espera a recarga da primeira terminar. */
  async function loadMore() {
    if (!hasMore.value || isLoadingMore.value || isRefreshing.value) return;
    isLoadingMore.value = true;
    loadMoreFailed.value = false;

    const version = mutationVersion;
    const currentSession = session;
    try {
      const result = await fetchNotifications(authStore.authHeader, {
        page: page.value + 1,
      });
      // Dados de antes de uma marcação: a pessoa clica de novo, ou a recarga
      // depois da marcação resolve.
      if (currentSession !== session || isStale(version)) return;
      // Um aviso novo no meio tempo empurra os outros de página: evita repetir.
      const known = new Set(items.value.map((n) => n.id));
      items.value = [
        ...items.value,
        ...result.items.filter((n) => !known.has(n.id)),
      ];
      unreadCount.value = result.unreadCount;
      page.value = result.page;
      hasMore.value = result.hasMore;
    } catch (error) {
      console.error("Erro ao carregar mais notificações:", error);
      if (currentSession === session) {
        loadMoreFailed.value = true;
        noteSessionExpired(error);
      }
    } finally {
      isLoadingMore.value = false;
    }
  }

  // Atualiza a tela antes da resposta; se a API falhar, desfaz.
  async function markAsRead(notificationId) {
    const notification = items.value.find((n) => n.id === notificationId);
    if (!notification || notification.read_at) return;

    notification.read_at = new Date().toISOString();
    unreadCount.value = Math.max(0, unreadCount.value - 1);
    await mutate(async () => {
      try {
        unreadCount.value = await markNotificationAsRead(
          authStore.authHeader,
          notificationId,
        );
      } catch (error) {
        console.error("Erro ao marcar notificação como lida:", error);
        notification.read_at = null;
        unreadCount.value += 1;
      }
    });
  }

  async function markAllAsRead() {
    const unread = items.value.filter((n) => !n.read_at);
    if (unreadCount.value === 0 && unread.length === 0) return;

    const previousCount = unreadCount.value;
    const now = new Date().toISOString();
    unread.forEach((n) => {
      n.read_at = now;
    });
    unreadCount.value = 0;
    await mutate(async () => {
      try {
        await markAllNotificationsAsRead(authStore.authHeader);
      } catch (error) {
        console.error("Erro ao marcar notificações como lidas:", error);
        unread.forEach((n) => {
          n.read_at = null;
        });
        unreadCount.value = previousCount;
        throw error;
      }
    });
  }

  async function loadPreferences() {
    preferences.value = await fetchNotificationPreferences(
      authStore.authHeader,
    );
    return preferences.value;
  }

  async function savePreferences(newPreferences) {
    preferences.value = await saveNotificationPreferences(
      authStore.authHeader,
      newPreferences,
    );
    return preferences.value;
  }

  // Ao sair da conta, nada do usuário anterior pode ficar na memória.
  function reset() {
    session += 1;
    reloadAfterMutations = false;
    items.value = [];
    status.value = "idle";
    isRefreshing.value = false;
    unreadCount.value = 0;
    page.value = 1;
    hasMore.value = false;
    isLoadingMore.value = false;
    loadMoreFailed.value = false;
    preferences.value = null;
    rejectedToken.value = null;
  }

  return {
    items,
    status,
    isRefreshing,
    unreadCount,
    hasMore,
    isLoadingMore,
    loadMoreFailed,
    preferences,
    isSessionExpired,
    sortedItems,
    unreadItems,
    load,
    loadMore,
    markAsRead,
    markAllAsRead,
    loadPreferences,
    savePreferences,
    reset,
  };
});
