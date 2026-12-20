<template>
  <Teleport to="body">
    <!-- Fica no DOM mesmo vazia, para os alertas entrarem numa região já
         existente e o leitor de tela anunciá-los. -->
    <TransitionGroup
      tag="div"
      name="ui-pilha-alertas"
      class="ui-pilha-alertas"
      v-bind="$attrs"
    >
      <div
        v-for="alerta in itens"
        :key="alerta.id"
        class="ui-pilha-alertas__item"
        @mouseenter="marcar(alerta.id, 'mouse', true)"
        @mouseleave="marcar(alerta.id, 'mouse', false)"
        @focusin="marcar(alerta.id, 'foco', true)"
        @focusout="sairDoFoco($event, alerta.id)"
      >
        <UiAlerta
          :tipo="alerta.tipo"
          :destaque="destaque"
          :icone="alerta.icone"
          fechavel
          anunciar
          @fechar="emit('fechar', alerta.id)"
        >
          {{ alerta.texto }}
        </UiAlerta>
      </div>
    </TransitionGroup>
  </Teleport>
</template>

<script>
const TIPOS = { success: "sucesso", error: "erro", neutral: "informe" };
</script>

<script setup>
import { computed, watch } from "vue";
import UiAlerta from "@/components/ui/UiAlerta.vue";

defineOptions({ name: "UiPilhaAlertas", inheritAttrs: false });

const props = defineProps({
  // No formato do useToast: [{ id, message, type, icon? }], o mais novo
  // primeiro. type: success, error ou neutral (informe).
  alertas: {
    type: Array,
    default: () => [],
  },
  destaque: {
    type: Boolean,
    default: false,
  },
});

// pausar e retomar ligam no pause e no resume do useToast.
const emit = defineEmits(["fechar", "pausar", "retomar"]);

const itens = computed(() =>
  props.alertas.map((alerta) => ({
    id: alerta.id,
    texto: alerta.message,
    tipo: TIPOS[alerta.type] || "erro",
    icone: String(alerta.icon || "")
      .replace(/^bi\s+/, "")
      .replace(/^bi-/, ""),
  })),
);

// O tempo fica parado enquanto o mouse ou o foco estiverem no alerta.
const presenca = new Map();

const marcar = (id, origem, ligado) => {
  const atual = presenca.get(id) || { mouse: false, foco: false };
  const antes = atual.mouse || atual.foco;
  atual[origem] = ligado;
  const depois = atual.mouse || atual.foco;
  presenca.set(id, atual);
  if (!antes && depois) emit("pausar", id);
  if (antes && !depois) {
    presenca.delete(id);
    emit("retomar", id);
  }
};

const sairDoFoco = (evento, id) => {
  if (!evento.currentTarget.contains(evento.relatedTarget)) {
    marcar(id, "foco", false);
  }
};

watch(itens, (lista) => {
  const ids = new Set(lista.map((alerta) => alerta.id));
  [...presenca.keys()].forEach((id) => ids.has(id) || presenca.delete(id));
});
</script>

<style scoped>
/* Pilha de alertas flutuantes: decisão dec-29. */
.ui-pilha-alertas {
  position: fixed;
  top: calc(var(--alerta-pilha-topo-mobile) + env(safe-area-inset-top, 0px));
  right: var(--alerta-pilha-margem);
  left: var(--alerta-pilha-margem);
  z-index: var(--alerta-pilha-z);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--alerta-pilha-gap);
  /* Só os alertas recebem cliques; o espaço entre eles, não. */
  pointer-events: none;
}

.ui-pilha-alertas__item {
  width: 100%;
  max-width: var(--alerta-pilha-largura-max);
  pointer-events: auto;
}

/* A opacidade anima no item e o deslocamento no alerta, como no AppToast. */
@media (prefers-reduced-motion: no-preference) {
  .ui-pilha-alertas-enter-active,
  .ui-pilha-alertas-leave-active {
    transition: opacity 0.28s ease;
  }

  .ui-pilha-alertas-enter-active .ui-alerta,
  .ui-pilha-alertas-leave-active .ui-alerta,
  .ui-pilha-alertas-move {
    transition: transform 0.28s cubic-bezier(0.16, 1, 0.3, 1);
  }

  .ui-pilha-alertas-enter-from .ui-alerta {
    transform: translateY(-12px);
  }

  .ui-pilha-alertas-leave-to .ui-alerta {
    transform: translateY(-8px);
  }
}

.ui-pilha-alertas-enter-from,
.ui-pilha-alertas-leave-to {
  opacity: 0;
}

@media (min-width: 768px) {
  .ui-pilha-alertas {
    top: var(--alerta-pilha-topo-desk);
  }

  .ui-pilha-alertas__item {
    width: max-content;
    min-width: var(--alerta-pilha-largura-min);
    max-width: min(var(--alerta-pilha-largura-max), 100%);
  }
}
</style>
