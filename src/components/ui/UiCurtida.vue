<template>
  <span class="ui-curtida" :class="{ 'ui-curtida--curtida': curtida }">
    <button
      type="button"
      class="ui-curtida__botao"
      :aria-pressed="curtida ? 'true' : 'false'"
      :aria-label="rotulo"
      :disabled="inativo"
      @click="curtida = !curtida"
    >
      <UiIcone
        :nome="curtida ? 'heart-fill' : 'heart'"
        tamanho="var(--curtida-icone)"
      />
    </button>
    <span v-if="total !== null" class="ui-curtida__total">{{ total }}</span>
  </span>
</template>

<script setup>
import UiIcone from "./UiIcone.vue";

defineOptions({ name: "UiCurtida" });

const curtida = defineModel({ type: Boolean, default: false });

defineProps({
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
</script>

<style scoped>
/* curtida do LINA: coração de 18px com a contagem ao lado. Interação: dec-35. */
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

.ui-curtida__total {
  color: var(--Preto);
  font-size: var(--p-fs);
  line-height: var(--p-lh);
}
</style>
