<template>
  <label class="ui-checkbox" :class="$attrs.class" :style="$attrs.style">
    <input
      v-model="modelo"
      v-bind="atributosEntrada()"
      type="checkbox"
      class="ui-checkbox__entrada visually-hidden"
      :value="valor"
    />
    <span class="ui-checkbox__caixa" aria-hidden="true">
      <i class="bi bi-square ui-checkbox__vazio" />
      <i class="bi bi-check-square ui-checkbox__marcado" />
    </span>
    <span v-if="texto" class="ui-checkbox__texto">{{ texto }}</span>
  </label>
</template>

<script setup>
import { useAttrs, watchEffect } from "vue";

defineOptions({ name: "UiCheckbox", inheritAttrs: false });

const props = defineProps({
  texto: {
    type: String,
    default: "",
  },
  // Com v-model em lista, o valor que este checkbox põe ou tira da lista.
  valor: {
    type: [String, Number],
    default: undefined,
  },
});

const modelo = defineModel({ type: [Boolean, Array], default: false });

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
      console.warn("[UiCheckbox] Sem `texto`, informe um aria-label.");
    }
  });
}
</script>

<style scoped>
/* checkbox do LINA: os ícones square e check-square sobre fundo Branco. O texto
   segue o do Seletor (decisão dec-18). */
.ui-checkbox {
  display: inline-flex;
  align-items: center;
  gap: var(--espaco-pp);
  cursor: pointer;
}

.ui-checkbox__caixa {
  display: inline-grid;
  flex: 0 0 auto;
  width: var(--checkbox-tamanho);
  height: var(--checkbox-tamanho);
  border-radius: var(--checkbox-raio);
  background-color: var(--Branco);
  color: var(--Cinza_M);
}

.ui-checkbox__caixa .bi {
  grid-area: 1 / 1;
  font-size: var(--checkbox-tamanho);
  line-height: 1;
}

.ui-checkbox__caixa .bi::before {
  display: block;
  vertical-align: top;
}

.ui-checkbox__marcado,
.ui-checkbox__entrada:checked + .ui-checkbox__caixa .ui-checkbox__vazio {
  display: none;
}

.ui-checkbox__entrada:checked + .ui-checkbox__caixa .ui-checkbox__marcado {
  display: block;
}

.ui-checkbox__entrada:focus-visible + .ui-checkbox__caixa {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

.ui-checkbox__texto {
  color: var(--Cinza_E);
  font-size: var(--rotulo-fs);
  font-weight: var(--rotulo-fw);
  line-height: var(--rotulo-lh);
  font-variation-settings: var(--fonte-9pt);
}

/* Inativo: decisão dec-19. */
.ui-checkbox:has(.ui-checkbox__entrada:disabled) {
  cursor: default;
}

.ui-checkbox__entrada:disabled + .ui-checkbox__caixa,
.ui-checkbox__entrada:disabled ~ .ui-checkbox__texto {
  color: var(--Cinza_C);
}
</style>
