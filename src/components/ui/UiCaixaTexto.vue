<template>
  <div
    class="ui-caixa-texto"
    :class="[
      $attrs.class,
      `ui-caixa-texto--${estado}`,
      { 'ui-caixa-texto--multilinha': multilinha },
    ]"
    :style="$attrs.style"
  >
    <textarea
      v-if="multilinha"
      v-model="modelo"
      v-bind="atributosEntrada"
      class="ui-caixa-texto__entrada"
    />
    <input
      v-else
      v-model="modelo"
      v-bind="atributosEntrada"
      class="ui-caixa-texto__entrada"
    />
    <button
      v-if="iconeAcao"
      type="button"
      class="ui-caixa-texto__acao"
      :aria-label="textoAcao"
      :disabled="inativo"
      @click="emit('acao')"
    >
      <i :class="['bi', `bi-${iconeAcao}`]" aria-hidden="true" />
    </button>
  </div>
</template>

<script setup>
import { computed, useAttrs, watchEffect } from "vue";

defineOptions({ name: "UiCaixaTexto", inheritAttrs: false });

const props = defineProps({
  // Campo de várias linhas (Dimensão=txt longo no Figma).
  multilinha: {
    type: Boolean,
    default: false,
  },
  estado: {
    type: String,
    default: "ativo",
    validator: (valor) => ["ativo", "erro", "validado"].includes(valor),
  },
  // Ícone à direita (nome do Bootstrap Icon, sem "bi-"), que dispara `acao`.
  iconeAcao: {
    type: String,
    default: "",
  },
  textoAcao: {
    type: String,
    default: "",
  },
});

const emit = defineEmits(["acao"]);

const modelo = defineModel({ type: [String, Number], default: "" });

const attrs = useAttrs();

const inativo = computed(
  () => attrs.disabled !== undefined && attrs.disabled !== false,
);

// class e style ficam na raiz; o resto (id, name, type, placeholder, disabled,
// aria-*) vai para o input ou o textarea.
const atributosEntrada = computed(() => {
  const resto = Object.fromEntries(
    Object.entries(attrs).filter(
      ([nome]) => !["class", "style"].includes(nome),
    ),
  );
  return {
    ...(props.multilinha ? {} : { type: "text" }),
    ...resto,
    "aria-invalid": props.estado === "erro" ? "true" : resto["aria-invalid"],
  };
});

if (import.meta.env.DEV) {
  watchEffect(() => {
    if (!attrs.id && !attrs["aria-label"] && !attrs["aria-labelledby"]) {
      console.warn(
        "[UiCaixaTexto] Informe um id ligado a um <label>, um aria-label ou um aria-labelledby.",
      );
    }
    if (props.iconeAcao && !props.textoAcao) {
      console.warn(
        `[UiCaixaTexto] O ícone de ação ("${props.iconeAcao}") precisa de textoAcao.`,
      );
    }
  });
}
</script>

<style scoped>
/* caixa_texto do LINA. Altura: decisão dec-12; foco: dec-02; validado: dec-13;
   inativo e hover: dec-25. */
.ui-caixa-texto {
  display: flex;
  align-items: center;
  gap: var(--caixa-texto-gap);
  box-sizing: border-box;
  width: 100%;
  height: var(--control-height-mobile);
  padding: 0 var(--caixa-texto-padding-x);
  border: var(--caixa-texto-borda) solid var(--Preto);
  border-radius: var(--caixa-texto-raio);
  background-color: var(--Off_white);
  color: var(--Cinza_M);
}

.ui-caixa-texto--multilinha {
  align-items: flex-start;
  height: auto;
  min-height: var(--caixa-texto-longo-altura);
  padding-block: var(--caixa-texto-padding-y);
}

.ui-caixa-texto--erro {
  border-color: var(--Negativo_E);
}

.ui-caixa-texto--validado {
  border-color: var(--Positivo_M);
}

/* O foco é desenhado na caixa, por fora da borda, para não se confundir com
   as cores de erro e de validado. */
.ui-caixa-texto:has(.ui-caixa-texto__entrada:focus-visible) {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

.ui-caixa-texto__entrada {
  flex: 1 1 auto;
  align-self: stretch;
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: var(--entrada-fs);
  font-weight: var(--entrada-fw);
  line-height: var(--entrada-lh);
}

.ui-caixa-texto__entrada:focus-visible {
  outline: none;
}

.ui-caixa-texto__entrada::placeholder {
  font-variation-settings: var(--fonte-9pt);
}

textarea.ui-caixa-texto__entrada {
  min-height: calc(
    var(--caixa-texto-longo-altura) - 2 * var(--caixa-texto-padding-y) - 2 *
      var(--caixa-texto-borda)
  );
  resize: vertical;
}

.ui-caixa-texto__acao {
  display: inline-flex;
  flex: 0 0 auto;
  padding: 0;
  border: 0;
  border-radius: 2px;
  background: none;
  color: var(--Cinza_E);
  font-size: var(--caixa-texto-icone);
  line-height: 1;
}

.ui-caixa-texto__acao .bi::before {
  display: block;
  vertical-align: top;
}

.ui-caixa-texto__acao:hover:not(:disabled) {
  color: var(--Laranja_E);
}

.ui-caixa-texto__acao:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

/* Inativo: borda, texto e ícone em Cinza_C (decisão dec-25). */
.ui-caixa-texto:has(.ui-caixa-texto__entrada:disabled) {
  border-color: var(--Cinza_C);
  color: var(--Cinza_C);
}

.ui-caixa-texto__entrada:disabled {
  -webkit-text-fill-color: currentColor;
  opacity: 1;
}

.ui-caixa-texto__entrada:disabled::placeholder {
  color: var(--Cinza_C);
}

.ui-caixa-texto__acao:disabled {
  color: var(--Cinza_C);
}

@media (min-width: 768px) {
  .ui-caixa-texto:not(.ui-caixa-texto--multilinha) {
    height: var(--control-height-desk);
  }
}
</style>
