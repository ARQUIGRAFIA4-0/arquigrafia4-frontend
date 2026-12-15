<template>
  <div
    :id="id"
    ref="panelRef"
    class="notification-panel"
    :class="{ 'notification-panel--tela-cheia': fullScreen }"
    role="dialog"
    :aria-modal="fullScreen ? 'true' : undefined"
    :aria-labelledby="`${id}-titulo`"
    tabindex="-1"
  >
    <header class="notification-panel__cabecalho">
      <button
        v-if="fullScreen"
        type="button"
        class="notification-panel__icone"
        aria-label="Fechar notificações"
        @click="emit('close')"
      >
        <i class="bi bi-arrow-left" aria-hidden="true" />
      </button>

      <h2 :id="`${id}-titulo`" class="notification-panel__titulo">
        Notificações
      </h2>

      <RouterLink
        :to="settingsRoute"
        class="notification-panel__icone"
        aria-label="Configurações de notificações"
        title="Configurações de notificações"
        @click="emit('close')"
      >
        <i class="bi bi-gear" aria-hidden="true" />
      </RouterLink>
    </header>

    <div class="notification-panel__barra">
      <div class="notification-panel__filtros" role="group" aria-label="Filtrar notificações">
        <button
          v-for="option in FILTERS"
          :key="option.id"
          type="button"
          class="notification-panel__filtro"
          :class="{ 'notification-panel__filtro--selecionado': filter === option.id }"
          :aria-pressed="filter === option.id"
          :data-texto="filterLabel(option)"
          @click="filter = option.id"
        >
          {{ filterLabel(option) }}
        </button>
      </div>
    </div>

    <div class="notification-panel__acoes">
      <button
        type="button"
        class="notification-panel__marcar"
        :disabled="unreadCount === 0"
        @click="emit('mark-all-read')"
      >
        Marcar todas como lidas
      </button>
    </div>

    <div
      ref="bodyRef"
      class="notification-panel__corpo"
      aria-live="polite"
      :aria-busy="status === 'loading'"
    >
      <!-- Primeira carga -->
      <ul v-if="status === 'loading'" class="notification-panel__esqueleto" aria-label="Carregando notificações">
        <li v-for="n in 3" :key="n" class="notification-panel__esqueleto-item">
          <span class="notification-panel__esqueleto-avatar" />
          <span class="notification-panel__esqueleto-linhas">
            <span class="notification-panel__esqueleto-linha" />
            <span class="notification-panel__esqueleto-linha notification-panel__esqueleto-linha--curta" />
          </span>
        </li>
      </ul>

      <!-- Erro -->
      <div v-else-if="status === 'error'" class="notification-panel__vazio">
        <i class="bi bi-exclamation-circle" aria-hidden="true" />
        <p>Não foi possível carregar as notificações.</p>
        <button type="button" class="notification-panel__marcar" @click="emit('retry')">
          Tentar novamente
        </button>
      </div>

      <!-- Lista vazia -->
      <div v-else-if="visibleItems.length === 0" class="notification-panel__vazio">
        <i :class="['bi', emptyState.icon]" aria-hidden="true" />
        <p>{{ emptyState.text }}</p>
        <p v-if="emptyState.detail" class="notification-panel__vazio-detalhe">
          {{ emptyState.detail }}
        </p>
      </div>

      <!-- Notificações agrupadas por data -->
      <template v-else>
        <section
          v-for="group in groups"
          :key="group.id"
          class="notification-panel__grupo"
          :aria-labelledby="`${id}-grupo-${group.id}`"
        >
          <h3 :id="`${id}-grupo-${group.id}`" class="notification-panel__grupo-titulo">
            {{ group.label }}
          </h3>
          <ul class="notification-panel__lista">
            <NotificationItem
              v-for="notification in group.items"
              :key="notification.id"
              :notification="notification"
              @select="emit('select', $event)"
            />
          </ul>
        </section>
      </template>

      <!-- Mais antigas, 20 por vez: carregam ao chegar perto do fim da lista -->
      <div
        v-if="status === 'ready' && hasMore"
        ref="sentinelRef"
        class="notification-panel__mais"
      >
        <template v-if="loadMoreFailed">
          <p class="notification-panel__mais-texto">
            Não foi possível carregar mais notificações.
          </p>
          <button type="button" class="notification-panel__marcar" @click="emit('load-more')">
            Tentar novamente
          </button>
        </template>
        <p v-else class="notification-panel__mais-texto">Carregando...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useIntersectionObserver } from "@vueuse/core";
import NotificationItem from "@/components/notifications/NotificationItem.vue";
import {
  groupNotificationsByDate,
  isRequestNotification,
} from "@/helpers/notifications";

defineOptions({ name: "NotificationPanel" });

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
  // Notificações já ordenadas, mais recentes primeiro.
  items: {
    type: Array,
    default: () => [],
  },
  unreadCount: {
    type: Number,
    default: 0,
  },
  // idle | loading | ready | error (o mesmo do store)
  status: {
    type: String,
    default: "idle",
  },
  // Há notificações mais antigas no servidor.
  hasMore: {
    type: Boolean,
    default: false,
  },
  loadingMore: {
    type: Boolean,
    default: false,
  },
  // A última página pedida falhou: mostra "Tentar novamente".
  loadMoreFailed: {
    type: Boolean,
    default: false,
  },
  // No mobile o painel vira uma tela própria.
  fullScreen: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["close", "select", "mark-all-read", "retry", "load-more"]);

// "Requisições": o que pede uma ação de quem recebe (pedidos para participar
// de um coletivo, novas sugestões nas suas imagens).
const FILTERS = [
  {
    id: "all",
    label: "Todas",
    matches: () => true,
    empty: {
      icon: "bi-bell",
      text: "Você ainda não tem notificações.",
      detail: "Avisos sobre suas imagens, sugestões e coletivos aparecem aqui.",
    },
  },
  {
    id: "unread",
    label: "Não lidas",
    matches: (n) => !n.read_at,
    empty: { icon: "bi-check2-circle", text: "Você leu todas as notificações." },
  },
  {
    id: "requests",
    label: "Requisições",
    matches: isRequestNotification,
    empty: {
      icon: "bi-inbox",
      text: "Você não tem requisições.",
      detail: "Pedidos para participar dos seus coletivos e novas sugestões nas suas imagens aparecem aqui.",
    },
  },
];

const filter = ref("all");
const currentFilter = computed(() => FILTERS.find((f) => f.id === filter.value));

// Entre parênteses, quantas não lidas há em "Não lidas" e em "Requisições".
const unreadByFilter = computed(() => ({
  unread: props.unreadCount,
  requests: props.items.filter((n) => !n.read_at && isRequestNotification(n)).length,
}));

const filterLabel = (option) => {
  const count = unreadByFilter.value[option.id];
  return count ? `${option.label} (${count})` : option.label;
};

const visibleItems = computed(() => props.items.filter(currentFilter.value.matches));
const emptyState = computed(() => currentFilter.value.empty);

const groups = computed(() => groupNotificationsByDate(visibleItems.value));

// Scroll infinito: quando o fim da lista aparece (ou fica a 80px de aparecer),
// pede a próxima página. Se depois dela o fim continuar à vista (página curta
// ou filtro com poucos itens), pede outra, até encher ou acabar.
const bodyRef = ref(null);
const sentinelRef = ref(null);
const isEndVisible = ref(false);

useIntersectionObserver(
  sentinelRef,
  ([entry]) => {
    isEndVisible.value = entry?.isIntersecting ?? false;
  },
  { root: bodyRef, rootMargin: "0px 0px 80px 0px" },
);

watch(
  () => [
    isEndVisible.value,
    props.hasMore,
    props.loadingMore,
    props.loadMoreFailed,
    props.status,
    props.items.length,
  ],
  () => {
    if (
      isEndVisible.value &&
      props.status === "ready" &&
      props.hasMore &&
      !props.loadingMore &&
      !props.loadMoreFailed
    ) {
      emit("load-more");
    }
  },
);

// Abre "Editar perfil" já rolado até a seção de notificações.
const settingsRoute = { name: "edit-my-profile", hash: "#notificacoes" };

const panelRef = ref(null);
// preventScroll: o foco não pode rolar a página de trás.
defineExpose({
  focus: () => panelRef.value?.focus({ preventScroll: true }),
});
</script>

<style scoped>
.notification-panel {
  position: absolute;
  top: calc(100% + var(--espaco-p));
  right: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  width: min(400px, calc(100vw - 2 * var(--espaco-m)));
  max-height: min(640px, calc(100dvh - 96px));
  overflow: hidden;
  border: 0.5px solid var(--Cinza_C);
  border-radius: 5px;
  background-color: var(--Branco);
  box-shadow: var(--shadow-elevation-high);
  color: var(--Cinza_E);
  text-align: left;
}

.notification-panel:focus {
  outline: none;
}

/* Mobile: tela própria, ocupando toda a área visível. */
.notification-panel--tela-cheia {
  position: fixed;
  inset: 0;
  width: 100%;
  max-height: none;
  border: 0;
  border-radius: 0;
  box-shadow: none;
  padding-top: env(safe-area-inset-top);
  padding-bottom: env(safe-area-inset-bottom);
}

.notification-panel__cabecalho {
  display: flex;
  align-items: center;
  gap: var(--espaco-pp);
  padding: var(--espaco-m) var(--espaco-m) var(--espaco-pp);
}

.notification-panel__titulo {
  flex: 1 1 auto;
  margin: 0;
  color: var(--h2-color);
  font-size: var(--h2-fs);
  font-weight: 700;
  line-height: var(--h2-lh);
}

.notification-panel__icone {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: transparent;
  color: var(--Cinza_E);
  text-decoration: none;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.notification-panel__icone:hover {
  background-color: var(--Off_white);
  color: var(--Laranja_E);
}

.notification-panel__icone:focus-visible,
.notification-panel__filtro:focus-visible,
.notification-panel__marcar:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

.notification-panel__icone .bi {
  font-size: 20px;
  line-height: 1;
}

.notification-panel__barra {
  padding: 0 var(--espaco-m);
  border-bottom: 0.5px solid var(--Cinza_C);
}

/* Filtros no visual das abas do Design System (UiAbas), em escala menor.
   Se não couberem (telas muito estreitas), rolam na horizontal. */
.notification-panel__filtros {
  display: flex;
  gap: var(--espaco-m);
  overflow-x: auto;
  scrollbar-width: none;
}

.notification-panel__filtros::-webkit-scrollbar {
  display: none;
}

/* Contorno de foco por dentro: a rolagem horizontal cortaria o de fora. */
.notification-panel__filtro:focus-visible {
  outline-offset: calc(-1 * var(--foco-largura));
}

.notification-panel__acoes {
  display: flex;
  justify-content: flex-end;
  padding: var(--espaco-ppp) var(--espaco-m);
}

.notification-panel__filtro {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  padding: var(--espaco-pp) 0;
  border: 0;
  border-bottom: var(--abas-linha) solid transparent;
  background: transparent;
  color: var(--Preto);
  font-size: 14px;
  font-weight: 300;
  line-height: 150%;
  white-space: nowrap;
}

/* Reserva a largura do texto em negrito, como no UiAbas. */
.notification-panel__filtro::after {
  content: attr(data-texto);
  height: 0;
  overflow: hidden;
  visibility: hidden;
  font-weight: 800;
}

.notification-panel__filtro:hover {
  color: var(--Laranja_E);
}

.notification-panel__filtro--selecionado {
  border-bottom-color: var(--Laranja_E);
  color: var(--Laranja_E);
  font-weight: 800;
}

.notification-panel__marcar {
  padding: var(--espaco-ppp) 0;
  border: 0;
  background: transparent;
  color: var(--Laranja_E);
  font-size: var(--rotulo-fs);
  font-weight: 500;
  line-height: var(--rotulo-lh);
  text-decoration: underline;
  text-underline-offset: 2px;
}

.notification-panel__marcar:disabled {
  opacity: var(--botao-inativo-opacidade);
  text-decoration: none;
  cursor: default;
}

.notification-panel__corpo {
  flex: 1 1 auto;
  min-height: 120px;
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}

.notification-panel__grupo + .notification-panel__grupo {
  border-top: 0.5px solid var(--Cinza_C);
}

.notification-panel__grupo-titulo {
  margin: 0;
  padding: var(--espaco-p) var(--espaco-m) var(--espaco-ppp);
  color: var(--Cinza_M);
  font-size: var(--rotulo-fs);
  font-weight: 700;
  line-height: var(--rotulo-lh);
  font-variation-settings: var(--fonte-9pt);
}

.notification-panel__lista {
  margin: 0;
  padding: 0;
}

.notification-panel__mais {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--espaco-ppp);
  padding: var(--espaco-p) var(--espaco-m) var(--espaco-m);
  border-top: 0.5px solid var(--Cinza_C);
}

.notification-panel__mais-texto {
  margin: 0;
  color: var(--Cinza_M);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.notification-panel__vazio {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--espaco-pp);
  padding: var(--espaco-gg) var(--espaco-g);
  text-align: center;
}

.notification-panel__vazio .bi {
  color: var(--Cinza_C);
  font-size: 32px;
}

.notification-panel__vazio p {
  margin: 0;
}

.notification-panel__vazio-detalhe {
  color: var(--Cinza_M);
  font-size: var(--rotulo-fs);
}

/* Esqueleto da primeira carga */
.notification-panel__esqueleto {
  margin: 0;
  padding: var(--espaco-p) 0;
  list-style: none;
}

.notification-panel__esqueleto-item {
  display: flex;
  gap: var(--espaco-p);
  padding: var(--espaco-p) var(--espaco-m);
}

.notification-panel__esqueleto-avatar,
.notification-panel__esqueleto-linha {
  background-color: color-mix(in srgb, var(--Cinza_C) 30%, var(--Branco));
  animation: notification-panel-pulso 1.2s ease-in-out infinite;
}

.notification-panel__esqueleto-avatar {
  flex: 0 0 auto;
  width: 40px;
  height: 40px;
  border-radius: 50%;
}

.notification-panel__esqueleto-linhas {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: var(--espaco-pp);
  padding-top: var(--espaco-ppp);
}

.notification-panel__esqueleto-linha {
  height: 12px;
  border-radius: 5px;
}

.notification-panel__esqueleto-linha--curta {
  width: 40%;
}

@keyframes notification-panel-pulso {
  50% {
    opacity: 0.5;
  }
}

@media (prefers-reduced-motion: reduce) {
  .notification-panel__icone {
    transition: none;
  }

  .notification-panel__esqueleto-avatar,
  .notification-panel__esqueleto-linha {
    animation: none;
  }
}
</style>
