<template>
  <li class="notification-item" :class="{ 'notification-item--nao-lida': !isRead }">
    <component
      :is="link ? 'a' : 'button'"
      v-bind="elementAttrs"
      class="notification-item__link"
      @click="select"
    >
      <span class="notification-item__avatar" aria-hidden="true">
        <img
          v-if="avatarUrl && !avatarFailed"
          :src="avatarUrl"
          alt=""
          @error="avatarFailed = true"
        />
        <span v-else class="notification-item__iniciais">{{ initials }}</span>
        <span class="notification-item__tipo">
          <i :class="['bi', `bi-${description.icon}`]" />
        </span>
      </span>

      <span class="notification-item__corpo">
        <span class="notification-item__texto">
          <span v-if="!isRead" class="visually-hidden">Não lida. </span>
          <template v-for="(part, index) in description.parts" :key="index">
            <strong v-if="part.strong">{{ part.text }}</strong>
            <template v-else>{{ part.text }}</template>
          </template>
        </span>
        <span class="notification-item__meta">
          <time :datetime="notification.created_at">{{ relativeTime }}</time>
          <span
            v-if="description.status"
            class="notification-item__status"
            :class="`notification-item__status--${description.status.tone}`"
          >
            {{ description.status.label }}
          </span>
        </span>
      </span>

      <span v-if="!isRead" class="notification-item__ponto" aria-hidden="true" />
    </component>
  </li>
</template>

<script setup>
import { computed, ref, watch } from "vue";
import { useLink } from "vue-router";
import { resolveAvatarUrl } from "@/helpers/avatarUrl";
import { formatRelativeTime } from "@/helpers/relativeTime";
import { describeNotification } from "@/helpers/notifications";

defineOptions({ name: "NotificationItem" });

const props = defineProps({
  notification: {
    type: Object,
    required: true,
  },
});

const emit = defineEmits(["select"]);

const description = computed(() => describeNotification(props.notification));
const isRead = computed(() => Boolean(props.notification.read_at));
const relativeTime = computed(() =>
  formatRelativeTime(props.notification.created_at),
);

// Mesmo padrão do UiItemLista: `useLink` não aceita destino vazio, então o
// item vira link ou botão na montagem (o tipo da notificação não muda).
const link = description.value.to
  ? useLink({ to: computed(() => description.value.to) })
  : null;

const elementAttrs = computed(() =>
  link ? { href: link.href.value } : { type: "button" },
);

function select(event) {
  emit("select", props.notification);
  link?.navigate(event);
}

const avatarUrl = computed(() => resolveAvatarUrl(description.value.actor));
const avatarFailed = ref(false);
watch(avatarUrl, () => {
  avatarFailed.value = false;
});

const initials = computed(() => {
  const name = description.value.actor?.name?.trim();
  if (!name) return "?";
  return name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
});
</script>

<style scoped>
.notification-item {
  list-style: none;
}

.notification-item__link {
  display: flex;
  align-items: flex-start;
  gap: var(--espaco-p);
  width: 100%;
  padding: var(--espaco-p) var(--espaco-m);
  border: 0;
  background-color: transparent;
  color: var(--Gray-900);
  text-align: left;
  text-decoration: none;
  transition: background-color 0.15s ease;
}

.notification-item--nao-lida .notification-item__link {
  background-color: color-mix(in srgb, var(--Laranja_C) 35%, var(--Branco));
}

.notification-item__link:hover {
  background-color: var(--Off_white);
}

.notification-item--nao-lida .notification-item__link:hover {
  background-color: color-mix(in srgb, var(--Laranja_C) 55%, var(--Branco));
}

/* Dentro de uma área com rolagem, o contorno por fora seria cortado. */
.notification-item__link:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: calc(-1 * var(--foco-largura));
}

.notification-item__avatar {
  position: relative;
  flex: 0 0 auto;
  width: 40px;
  height: 40px;
}

.notification-item__avatar img,
.notification-item__iniciais {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.notification-item__iniciais {
  background-color: var(--Cinza_E);
  color: var(--Branco);
  font-size: 13px;
  font-weight: 700;
  line-height: 1;
}

/* Ícone do tipo de notificação, no canto do avatar. */
.notification-item__tipo {
  position: absolute;
  right: -4px;
  bottom: -4px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 20px;
  height: 20px;
  border: 2px solid var(--Branco);
  border-radius: 50%;
  background-color: var(--Laranja_E);
  color: var(--Branco);
}

.notification-item__tipo .bi {
  font-size: 10px;
  line-height: 1;
}

.notification-item__corpo {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: var(--espaco-ppp);
  min-width: 0;
}

.notification-item__texto {
  font-size: var(--p-fs);
  line-height: var(--p-lh);
  overflow-wrap: anywhere;
}

.notification-item__texto strong {
  font-weight: 700;
}

.notification-item--nao-lida .notification-item__texto {
  color: var(--Preto);
}

.notification-item__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
  color: var(--Cinza_M);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
  font-variation-settings: var(--fonte-9pt);
}

.notification-item__status {
  padding: 0 var(--espaco-pp);
  border-radius: 999px;
  font-weight: 700;
}

.notification-item__status--positivo {
  background-color: var(--Positivo_C);
  color: var(--Positivo_E);
}

.notification-item__status--parcial {
  background-color: var(--Laranja_C);
  color: var(--Laranja_E);
}

.notification-item__status--negativo {
  background-color: var(--Negativo_C);
  color: var(--Negativo_E);
}

.notification-item__ponto {
  flex: 0 0 auto;
  width: 8px;
  height: 8px;
  margin-top: 6px;
  border-radius: 50%;
  background-color: var(--Laranja_E);
}

@media (prefers-reduced-motion: reduce) {
  .notification-item__link {
    transition: none;
  }
}
</style>
