<template>
  <label class="ui-seletor" :class="$attrs.class" :style="$attrs.style">
    <input
      v-model="modelo"
      v-bind="atributosEntrada()"
      type="radio"
      class="ui-seletor__entrada visually-hidden"
      :value="valor"
    />
    <span class="ui-seletor__circulo" aria-hidden="true" />
    <span v-if="texto" class="ui-seletor__texto">{{ texto }}</span>
  </label>
</template>

<script setup>
import { useAttrs, watchEffect } from "vue";

defineOptions({ name: "UiSeletor", inheritAttrs: false });

const props = defineProps({
  valor: {
    type: [String, Number, Boolean],
    required: true,
  },
  texto: {
    type: String,
    default: "",
  },
});

const modelo = defineModel({ type: [String, Number, Boolean], default: null });

const attrs = useAttrs();

// class e style ficam na raiz; o resto (name, id, disabled, aria-*) vai para o input.
const atributosEntrada = () =>
  Object.fromEntries(
    Object.entries(attrs).filter(
      ([nome]) => !["class", "style"].includes(nome),
    ),
  );

if (import.meta.env.DEV) {
  watchEffect(() => {
    if (!props.texto && !attrs["aria-label"]) {
      console.warn("[UiSeletor] Sem `texto`, informe um aria-label.");
    }
  });
}
</script>

<style scoped>
/* Seletor do LINA, com o texto das telas do Interfaces (decisão dec-18). */
.ui-seletor {
  display: inline-flex;
  align-items: center;
  gap: var(--espaco-pp);
  cursor: pointer;
}

.ui-seletor__circulo {
  display: inline-grid;
  flex: 0 0 auto;
  place-items: center;
  box-sizing: border-box;
  width: var(--seletor-tamanho);
  height: var(--seletor-tamanho);
  border: 1px solid var(--Preto);
  border-radius: 50%;
  background-color: var(--Branco);
}

.ui-seletor__entrada:checked + .ui-seletor__circulo::after {
  content: "";
  width: var(--seletor-ponto);
  height: var(--seletor-ponto);
  border-radius: 50%;
  background-color: var(--Preto);
}

.ui-seletor__entrada:focus-visible + .ui-seletor__circulo {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

.ui-seletor__texto {
  color: var(--Cinza_E);
  font-size: var(--rotulo-fs);
  font-weight: var(--rotulo-fw);
  line-height: var(--rotulo-lh);
  font-variation-settings: var(--fonte-9pt);
}

/* Inativo: decisões dec-19 e dec-27. */
.ui-seletor:has(.ui-seletor__entrada:disabled) {
  cursor: not-allowed;
}

.ui-seletor__entrada:disabled + .ui-seletor__circulo {
  border-color: var(--Cinza_C);
  background-color: transparent;
}

.ui-seletor__entrada:disabled + .ui-seletor__circulo::after {
  background-color: var(--Cinza_C);
}

.ui-seletor__entrada:disabled ~ .ui-seletor__texto {
  color: var(--Cinza_C);
}
</style>
