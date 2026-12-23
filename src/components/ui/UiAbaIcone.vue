<template>
  <button
    type="button"
    class="ui-aba-icone"
    :class="{
      'ui-aba-icone--alternavel': selecionado !== null,
      'ui-aba-icone--selecionado': selecionado === true,
    }"
    :aria-pressed="selecionado === null ? undefined : String(selecionado)"
    :aria-label="rotulo"
    :title="rotulo"
    :disabled="inativo"
  >
    <UiIcone :nome="icone" tamanho="var(--aba-icone-icone)" />
  </button>
</template>

<script setup>
import UiIcone from "./UiIcone.vue";

defineOptions({ name: "UiAbaIcone" });

defineProps({
  // Nome do UiIcone, inclusive da biblioteca própria.
  icone: {
    type: String,
    required: true,
  },
  // Nome do botão e dica no hover: o ícone sozinho não diz o que faz.
  rotulo: {
    type: String,
    required: true,
  },
  // null = ação (baixar); true/false = alternável, com aria-pressed
  // (informações, modo de edição, 3D).
  selecionado: {
    type: Boolean,
    default: null,
  },
  inativo: {
    type: Boolean,
    default: false,
  },
});
</script>

<style scoped>
/* item_tab_icone do LINA, com a aparência das telas do Interfaces (dec-37). */
.ui-aba-icone {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: var(--aba-icone-tamanho);
  height: var(--aba-icone-tamanho);
  padding: 0;
  border: 0;
  border-radius: var(--aba-icone-raio);
  background-color: transparent;
  color: var(--Cinza_E);
  cursor: pointer;
}

.ui-aba-icone--alternavel {
  background-color: var(--Cinza_C);
}

.ui-aba-icone--selecionado {
  background-color: var(--Laranja_E);
  color: var(--Branco);
}

/* Só a ação muda no hover: sobre o Cinza_C, o Laranja_E teria 2,4:1. */
.ui-aba-icone:not(.ui-aba-icone--alternavel):hover:not(:disabled) {
  color: var(--Laranja_E);
}

.ui-aba-icone:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

.ui-aba-icone:disabled {
  background-color: transparent;
  color: var(--Cinza_C);
  cursor: not-allowed;
}
</style>
