<template>
  <span class="ui-curtida" :class="{ 'ui-curtida--curtida': curtida }">
    <button
      type="button"
      class="ui-curtida__botao"
      :aria-pressed="curtida ? 'true' : 'false'"
      :aria-label="rotulo"
      :disabled="inativo"
      @click="alternar"
    >
      <UiIcone
        :nome="curtida ? 'heart-fill' : 'heart'"
        tamanho="var(--curtida-icone)"
        class="ui-curtida__coracao"
        :class="{ 'ui-curtida__coracao--pulso': pulsando }"
        @animationend="pulsando = false"
      />
    </button>
    <span v-if="total !== null" class="ui-curtida__total">
      <Transition :name="`ui-curtida-${sentido}`">
        <span :key="total" class="ui-curtida__numero">{{ total }}</span>
      </Transition>
    </span>
  </span>
</template>

<script setup>
import { nextTick, ref, watch } from "vue";
import UiIcone from "./UiIcone.vue";

defineOptions({ name: "UiCurtida" });

const curtida = defineModel({ type: Boolean, default: false });

const props = defineProps({
  // Fora do botão: o leitor de tela anuncia "Curtir, pressionado" e lê a
  // contagem como texto.
  total: {
    type: Number,
    default: null,
  },
  rotulo: {
    type: String,
    default: "Curtir",
  },
  inativo: {
    type: Boolean,
    default: false,
  },
});

const pulsando = ref(false);

// Com v-model, a leitura só muda quando a tela devolve o valor: o novo estado
// vem do clique, não de curtida.value.
const alternar = async () => {
  const curtiu = !curtida.value;
  curtida.value = curtiu;
  if (!curtiu) return;
  pulsando.value = false;
  await nextTick();
  pulsando.value = true;
};

// A contagem rola no sentido da mudança: o número novo entra por baixo quando
// sobe e por cima quando desce.
const sentido = ref("sobe");
watch(
  () => props.total,
  (novo, antigo) => {
    sentido.value = novo < antigo ? "desce" : "sobe";
  },
);
</script>

<style scoped>
/* curtida do LINA: coração de 18px com a contagem ao lado. Interação e
   animação: dec-35. */
.ui-curtida {
  display: inline-flex;
  align-items: center;
  gap: var(--curtida-gap);
}

/* Alvo de 24px; a margem negativa mantém o coração com 18px no layout. */
.ui-curtida__botao {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: var(--espaco-g);
  height: var(--espaco-g);
  margin: calc((var(--curtida-icone) - var(--espaco-g)) / 2);
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: var(--Cinza_M);
  cursor: pointer;
}

.ui-curtida__botao:hover:not(:disabled),
.ui-curtida--curtida .ui-curtida__botao {
  color: var(--Laranja_E);
}

.ui-curtida__botao:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: calc(-1 * var(--foco-largura));
}

.ui-curtida__botao:disabled {
  color: var(--Cinza_C);
  cursor: not-allowed;
}

.ui-curtida__coracao--pulso {
  animation: ui-curtida-pulso var(--curtida-animacao) ease-out;
}

@keyframes ui-curtida-pulso {
  50% {
    transform: scale(1.3);
  }
}

/* O número que sai fica por cima do que entra, e a caixa recorta os dois. */
.ui-curtida__total {
  position: relative;
  display: inline-flex;
  overflow: hidden;
  color: var(--Preto);
  font-size: var(--p-fs);
  line-height: var(--p-lh);
}

.ui-curtida-sobe-enter-active,
.ui-curtida-sobe-leave-active,
.ui-curtida-desce-enter-active,
.ui-curtida-desce-leave-active {
  transition:
    transform var(--curtida-animacao) ease-out,
    opacity var(--curtida-animacao) ease-out;
}

.ui-curtida-sobe-leave-active,
.ui-curtida-desce-leave-active {
  position: absolute;
  top: 0;
  left: 0;
}

.ui-curtida-sobe-enter-from,
.ui-curtida-desce-leave-to {
  transform: translateY(100%);
  opacity: 0;
}

.ui-curtida-sobe-leave-to,
.ui-curtida-desce-enter-from {
  transform: translateY(-100%);
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .ui-curtida__coracao--pulso {
    animation: none;
  }

  .ui-curtida-sobe-enter-active,
  .ui-curtida-sobe-leave-active,
  .ui-curtida-desce-enter-active,
  .ui-curtida-desce-leave-active {
    transition: none;
  }
}
</style>
