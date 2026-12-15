<template>
  <div ref="rootRef" class="notification-bell">
    <button
      ref="buttonRef"
      type="button"
      class="notification-bell__botao"
      :class="{ 'notification-bell__botao--aberto': isOpen }"
      :aria-label="buttonLabel"
      aria-haspopup="dialog"
      :aria-expanded="isOpen"
      :aria-controls="isOpen ? PANEL_ID : undefined"
      @click="toggle"
    >
      <i :class="['bi', isOpen ? 'bi-bell-fill' : 'bi-bell']" aria-hidden="true" />
      <span v-if="unreadCount > 0" class="notification-bell__badge" aria-hidden="true">
        {{ badgeText }}
      </span>
    </button>

    <Transition name="notification-panel">
      <NotificationPanel
        v-if="isOpen"
        :id="PANEL_ID"
        ref="panelRef"
        :items="sortedItems"
        :unread-count="unreadCount"
        :status="status"
        :has-more="hasMore"
        :loading-more="isLoadingMore"
        :load-more-failed="loadMoreFailed"
        :full-screen="isMobile"
        @close="close({ returnFocus: true })"
        @select="handleSelect"
        @mark-all-read="handleMarkAllRead"
        @retry="notificationsStore.load()"
        @load-more="notificationsStore.loadMore()"
      />
    </Transition>
  </div>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { useRoute } from "vue-router";
import { storeToRefs } from "pinia";
import {
  onClickOutside,
  useDocumentVisibility,
  useEventListener,
  useIntervalFn,
  useMediaQuery,
  useScrollLock,
} from "@vueuse/core";
import NotificationPanel from "@/components/notifications/NotificationPanel.vue";
import { useNotificationsStore } from "@/store/notifications";

defineOptions({ name: "NotificationBell" });

const PANEL_ID = "central-de-notificacoes";
const MAX_BADGE = 9;
// De quanto em quanto tempo o contador é atualizado com a página aberta.
const REFRESH_INTERVAL_MS = 60 * 1000;

const route = useRoute();
const notificationsStore = useNotificationsStore();
const {
  sortedItems,
  unreadCount,
  status,
  hasMore,
  isLoadingMore,
  loadMoreFailed,
} = storeToRefs(notificationsStore);

// Mesmo corte de 768px dos tokens e do restante do layout.
const isMobile = useMediaQuery("(max-width: 767.98px)");

const rootRef = ref(null);
const buttonRef = ref(null);
const panelRef = ref(null);
const isOpen = ref(false);

const badgeText = computed(() =>
  unreadCount.value > MAX_BADGE ? `${MAX_BADGE}+` : String(unreadCount.value),
);

const buttonLabel = computed(() => {
  if (unreadCount.value === 0) return "Notificações";
  if (unreadCount.value === 1) return "Notificações, 1 não lida";
  return `Notificações, ${unreadCount.value} não lidas`;
});

function open() {
  isOpen.value = true;
  // Recarrega ao abrir para mostrar o que chegou desde a última vez; a lista
  // atual continua na tela enquanto isso.
  notificationsStore.load();
  nextTick(() => panelRef.value?.focus());
}

function close({ returnFocus = false } = {}) {
  if (!isOpen.value) return;
  isOpen.value = false;
  if (returnFocus) buttonRef.value?.focus();
}

function toggle() {
  if (isOpen.value) close();
  else open();
}

function handleSelect(notification) {
  notificationsStore.markAsRead(notification.id);
  close();
}

async function handleMarkAllRead() {
  try {
    await notificationsStore.markAllAsRead();
  } catch {
    // O store já desfez a marcação; a lista volta ao estado anterior.
  }
}

// Desktop: fecha ao clicar fora. No mobile o painel cobre a tela inteira.
onClickOutside(rootRef, () => close());

useEventListener(window, "keydown", (event) => {
  if (event.key === "Escape" && isOpen.value) close({ returnFocus: true });
});

// Qualquer navegação (clique numa notificação, engrenagem, voltar do
// navegador) fecha o painel.
watch(
  () => route.fullPath,
  () => close(),
);

// No mobile o painel é uma tela: a página de trás não pode rolar.
const bodyScrollLock = useScrollLock(document.body);
watch(
  () => isOpen.value && isMobile.value,
  (locked) => {
    bodyScrollLock.value = locked;
  },
);

onMounted(() => {
  notificationsStore.load();
});

// Avisos novos chegam sem recarregar a página: atualiza a cada minuto e ao
// voltar para a aba. Com o painel aberto não atualiza, para a lista não
// mudar (nem perder as páginas já carregadas) enquanto a pessoa lê. Com a
// sessão vencida (a API respondeu 401) também não: só repetiria o erro.
const visibility = useDocumentVisibility();

function refreshInBackground() {
  if (notificationsStore.isSessionExpired) return;
  if (!isOpen.value && visibility.value === "visible") {
    notificationsStore.load();
  }
}

useIntervalFn(refreshInBackground, REFRESH_INTERVAL_MS);
watch(visibility, (current, previous) => {
  if (current === "visible" && previous === "hidden") refreshInBackground();
});

// O sino só existe com usuário logado; ao sair da conta, limpa os dados.
onBeforeUnmount(() => {
  bodyScrollLock.value = false;
  notificationsStore.reset();
});
</script>

<style scoped>
/* O painel se posiciona pela coluna de ícones do cabeçalho (position:
   relative), para alinhar à direita com o último ícone. */
.notification-bell {
  display: flex;
}

.notification-bell__botao {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 var(--espaco-ppp);
  border: 0;
  background: transparent;
  color: var(--Cinza_E);
  line-height: 1;
}

.notification-bell__botao:hover,
.notification-bell__botao--aberto {
  color: var(--Laranja_E);
}

.notification-bell__botao:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
  border-radius: 2px;
}

.notification-bell__badge {
  position: absolute;
  top: -6px;
  right: -6px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 18px;
  height: 18px;
  padding: 0 4px;
  border: 2px solid var(--Branco);
  border-radius: 999px;
  background-color: var(--Laranja_E);
  color: var(--Branco);
  font-size: 10px;
  font-weight: 700;
  line-height: 1;
}

.notification-panel-enter-active,
.notification-panel-leave-active {
  transition:
    opacity 0.15s ease,
    transform 0.15s ease;
}

.notification-panel-enter-from,
.notification-panel-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media (prefers-reduced-motion: reduce) {
  .notification-panel-enter-active,
  .notification-panel-leave-active {
    transition: opacity 0.15s ease;
  }

  .notification-panel-enter-from,
  .notification-panel-leave-to {
    transform: none;
  }
}
</style>
