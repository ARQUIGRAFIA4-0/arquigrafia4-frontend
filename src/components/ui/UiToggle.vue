<template>
  <label
    class="ui-toggle"
    :class="[$attrs.class, { 'ui-toggle--texto-antes': textoAntes }]"
    :style="$attrs.style"
  >
    <input
      v-model="modelo"
      v-bind="atributosEntrada()"
      type="checkbox"
      role="switch"
      class="ui-toggle__entrada visually-hidden"
    />
    <span class="ui-toggle__trilho" aria-hidden="true" />
    <span v-if="texto" class="ui-toggle__texto">{{ texto }}</span>
  </label>
</template>

<script setup>
import { useAttrs, watchEffect } from "vue";

defineOptions({ name: "UiToggle", inheritAttrs: false });

const props = defineProps({
  texto: {
    type: String,
    default: "",
  },
  // Texto à esquerda e toggle à direita, ocupando a linha (como na entrada_dado).
  textoAntes: {
    type: Boolean,
    default: false,
  },
});

const modelo = defineModel({ type: Boolean, default: false });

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
    if (!props.texto && !attrs["aria-label"] && !attrs.id) {
      console.warn(
        "[UiToggle] Sem `texto`, informe um aria-label ou um id ligado a um <label>.",
      );
    }
  });
}
</script>

<style scoped>
/* toggle do LINA, com o texto das telas do Interfaces (decisões dec-17 e dec-18). */
.ui-toggle {
  display: inline-flex;
  align-items: center;
  gap: var(--toggle-texto-gap);
  cursor: pointer;
}

.ui-toggle--texto-antes {
  display: flex;
  justify-content: space-between;
}

.ui-toggle--texto-antes .ui-toggle__texto {
  order: -1;
}

.ui-toggle__trilho {
  position: relative;
  flex: 0 0 auto;
  width: var(--toggle-largura);
  height: var(--toggle-trilho-altura);
  margin-block: calc((var(--toggle-altura) - var(--toggle-trilho-altura)) / 2);
  border-radius: calc(var(--toggle-trilho-altura) / 2);
  background-color: var(--Cinza_M);
}

.ui-toggle__trilho::after {
  content: "";
  position: absolute;
  top: calc((var(--toggle-trilho-altura) - var(--toggle-bolinha)) / 2);
  left: calc((var(--toggle-trilho-altura) - var(--toggle-bolinha)) / 2);
  width: var(--toggle-bolinha);
  height: var(--toggle-bolinha);
  border-radius: 50%;
  background-color: var(--Branco);
  transition: transform 0.15s ease;
}

.ui-toggle__entrada:checked + .ui-toggle__trilho {
  background-color: var(--Azul_M);
}

.ui-toggle__entrada:checked + .ui-toggle__trilho::after {
  transform: translateX(
    calc(var(--toggle-largura) - var(--toggle-trilho-altura))
  );
}

.ui-toggle__entrada:focus-visible + .ui-toggle__trilho {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

.ui-toggle__texto {
  color: var(--Cinza_E);
  font-size: var(--rotulo-fs);
  font-weight: var(--rotulo-fw);
  line-height: var(--rotulo-lh);
  font-variation-settings: var(--fonte-9pt);
}

/* Inativo: decisões dec-19 e dec-27. A posição da bolinha continua mostrando
   o estado. */
.ui-toggle:has(.ui-toggle__entrada:disabled) {
  cursor: not-allowed;
}

.ui-toggle__entrada:disabled + .ui-toggle__trilho {
  background-color: var(--Cinza_C);
}

.ui-toggle__entrada:disabled ~ .ui-toggle__texto {
  color: var(--Cinza_C);
}

@media (prefers-reduced-motion: reduce) {
  .ui-toggle__trilho::after {
    transition: none;
  }
}
</style>
