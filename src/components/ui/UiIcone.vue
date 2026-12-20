<template>
  <span
    class="ui-icone"
    :class="{ 'ui-icone--marca': marca }"
    :style="{ '--_tamanho': tamanhoCss }"
    :role="rotulo ? 'img' : undefined"
    :aria-label="rotulo || undefined"
    :aria-hidden="rotulo ? undefined : 'true'"
  >
    <svg
      v-if="proprio"
      class="ui-icone__svg"
      :viewBox="proprio.viewBox"
      :style="{ aspectRatio: proporcao }"
      fill="currentColor"
      focusable="false"
      aria-hidden="true"
    >
      <component
        :is="elemento.tag"
        v-for="(elemento, indice) in proprio.elementos"
        :key="indice"
        v-bind="elemento.atributos"
      />
    </svg>
    <i
      v-else
      :class="['bi', `bi-${nome}`, 'ui-icone__bi']"
      aria-hidden="true"
    />
  </span>
</template>

<script setup>
import { computed } from "vue";
import { ICONES_ARQUIGRAFIA } from "./iconesArquigrafia.js";

defineOptions({ name: "UiIcone" });

const props = defineProps({
  // Nome do Bootstrap Icon sem o prefixo bi- (ex.: download) ou da biblioteca
  // própria (ex.: logo-orcid).
  nome: {
    type: String,
    required: true,
  },
  // Número em px ou o token do componente, como "var(--curtida-icone)". Sem
  // escala: cada componente declara o seu (dec-34).
  tamanho: {
    type: [Number, String],
    default: 24,
  },
  // Só quando o ícone sozinho carrega significado; vazio, ele é decorativo.
  rotulo: {
    type: String,
    default: "",
  },
  // Bolinha de filtro ativo (search_active e similares no Figma).
  marca: {
    type: Boolean,
    default: false,
  },
});

const proprio = computed(() => ICONES_ARQUIGRAFIA[props.nome] || null);

const tamanhoCss = computed(() =>
  typeof props.tamanho === "number" ? `${props.tamanho}px` : props.tamanho,
);

// Os ícones próprios mais largos que altos (ordenação, IIIF) crescem na largura.
const proporcao = computed(() => {
  if (!proprio.value) return undefined;
  const [, , largura, altura] = proprio.value.viewBox.split(" ");
  return `${largura} / ${altura}`;
});
</script>

<style scoped>
/* Ícone do LINA (bibliotecas padrão e própria). Cor e tamanho: dec-34. */
.ui-icone {
  position: relative;
  display: inline-block;
  flex: none;
  line-height: 0;
  vertical-align: -0.125em;
}

/* O .bi global do site tem 20px; o tamanho vai no próprio ícone. Os glifos têm
   larguras diferentes: o quadro é quadrado, como no Figma, e o glifo, centrado. */
.ui-icone__bi {
  display: block;
  width: var(--_tamanho);
  height: var(--_tamanho);
  font-size: var(--_tamanho);
  line-height: 1;
  text-align: center;
}

.ui-icone__bi::before {
  display: block;
}

.ui-icone__svg {
  display: block;
  width: auto;
  height: var(--_tamanho);
  overflow: hidden;
}

/* Bolinha de 9px num ícone de 24, a 1px do topo e 3px da direita, com anel
   Off_white por fora, como no Figma. */
.ui-icone--marca::after {
  position: absolute;
  top: calc(var(--_tamanho) / 24);
  right: calc(var(--_tamanho) * 0.125);
  width: calc(var(--_tamanho) * 0.375);
  height: calc(var(--_tamanho) * 0.375);
  border-radius: 50%;
  background-color: var(--Laranja_M);
  box-shadow: 0 0 0 var(--icone-marca-anel) var(--Off_white);
  content: "";
}
</style>
