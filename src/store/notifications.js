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
 * Estado da central de notificações do usuário logado: a lista, o total de
 * não lidas (para o badge do cabeçalho) e as preferências de e-mail.
 */
export const useNotificationsStore = defineStore("notifications", () => {
  const authStore = useAuthStore();

  const items = ref([]);
  // idle → nunca carregou; loading → primeira carga; ready; error.
  const status = ref("idle");
  const isRefreshing = ref(false);

  const preferences = ref(null);

  const sortedItems = computed(() =>
    [...items.value].sort(
      (a, b) => new Date(b.created_at) - new Date(a.created_at),
    ),
  );
  const unreadItems = computed(() =>
    sortedItems.value.filter((n) => !n.read_at),
  );
  const unreadCount = computed(() => unreadItems.value.length);

  /**
   * Carrega a lista. Nas recargas a lista atual continua na tela até a nova
   * chegar (sem piscar o estado de carregamento).
   */
  async function load() {
    if (status.value === "ready") {
      isRefreshing.value = true;
    } else {
      status.value = "loading";
    }

    try {
      items.value = await fetchNotifications(authStore.authHeader);
      status.value = "ready";
    } catch (error) {
      console.error("Erro ao carregar notificações:", error);
      if (status.value !== "ready") status.value = "error";
    } finally {
      isRefreshing.value = false;
    }
  }

  // Atualiza a tela antes da resposta; se a API falhar, desfaz.
  async function markAsRead(notificationId) {
    const notification = items.value.find((n) => n.id === notificationId);
    if (!notification || notification.read_at) return;

    notification.read_at = new Date().toISOString();
    try {
      await markNotificationAsRead(authStore.authHeader, notificationId);
    } catch (error) {
      console.error("Erro ao marcar notificação como lida:", error);
      notification.read_at = null;
    }
  }

  async function markAllAsRead() {
    const unread = items.value.filter((n) => !n.read_at);
    if (unread.length === 0) return;

    const now = new Date().toISOString();
    unread.forEach((n) => {
      n.read_at = now;
    });
    try {
      await markAllNotificationsAsRead(authStore.authHeader);
    } catch (error) {
      console.error("Erro ao marcar notificações como lidas:", error);
      unread.forEach((n) => {
        n.read_at = null;
      });
      throw error;
    }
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
    items.value = [];
    status.value = "idle";
    isRefreshing.value = false;
    preferences.value = null;
  }

  return {
    items,
    status,
    isRefreshing,
    preferences,
    sortedItems,
    unreadItems,
    unreadCount,
    load,
    markAsRead,
    markAllAsRead,
    loadPreferences,
    savePreferences,
    reset,
  };
});
