<template>
  <span
    class="ui-carregando"
    :class="{ 'ui-carregando--parado': passo }"
    role="status"
  >
    <svg
      class="ui-carregando__marca"
      viewBox="0 0 84 99"
      fill="none"
      focusable="false"
      aria-hidden="true"
    >
      <path class="ui-carregando__trilho" :d="MARCA" />
      <path
        v-for="(desenho, indice) in PASSOS"
        :key="indice"
        :d="desenho"
        class="ui-carregando__passo"
        :class="[
          `ui-carregando__passo--${indice + 2}`,
          { 'ui-carregando__passo--fixo': passo === indice + 2 },
        ]"
      />
    </svg>
    <span class="visually-hidden">{{ texto }}</span>
  </span>
</template>

<script>
// A marca do Arquigrafia, como no loading-icone do LINA: o passo 1 é só o trilho
// em Azul_C; cada passo seguinte acende mais um trecho em Azul_M. A ponta solta
// termina onde termina o trilho, e a ponta que avança cobre o canto seguinte.
const MARCA = "M60 60V12H12V87H72";
const PASSOS = [
  "M60 60V7.725",
  "M60 60V12H7.725",
  "M60 60V12H12V91.275",
  MARCA,
];
</script>

<script setup>
defineOptions({ name: "UiCarregando" });

defineProps({
  // Lido pelo leitor de tela; o desenho é decorativo.
  texto: {
    type: String,
    default: "Carregando",
  },
  // De 1 a 5: para o ciclo num passo, para um progresso conhecido.
  passo: {
    type: Number,
    default: null,
    validator: (valor) => valor >= 1 && valor <= 5,
  },
});
</script>

<style scoped>
/* loading-icone do LINA: 5 passos de 200ms, sem transição. Movimento: dec-36. */
.ui-carregando {
  display: inline-block;
  flex: none;
  line-height: 0;
}

.ui-carregando__marca {
  display: block;
  width: var(--carregando-largura);
  height: var(--carregando-altura);
}

.ui-carregando__trilho,
.ui-carregando__passo {
  fill: none;
  stroke-width: 8.55;
}

.ui-carregando__trilho {
  stroke: var(--Azul_C);
}

/* Cada passo aparece na sua quinta parte do ciclo. */
.ui-carregando__passo {
  stroke: var(--Azul_M);
  opacity: 0;
  animation: ui-carregando-passo var(--carregando-ciclo) step-end infinite;
}

.ui-carregando__passo--2 {
  animation-delay: calc(var(--carregando-ciclo) * 0.2);
}

.ui-carregando__passo--3 {
  animation-delay: calc(var(--carregando-ciclo) * 0.4);
}

.ui-carregando__passo--4 {
  animation-delay: calc(var(--carregando-ciclo) * 0.6);
}

.ui-carregando__passo--5 {
  animation-delay: calc(var(--carregando-ciclo) * 0.8);
}

@keyframes ui-carregando-passo {
  0% {
    opacity: 1;
  }

  20% {
    opacity: 0;
  }
}

.ui-carregando--parado .ui-carregando__passo {
  animation: none;
}

.ui-carregando--parado .ui-carregando__passo--fixo {
  opacity: 1;
}

/* Sem movimento, o desenho fica parado no passo 3, ainda pela metade. */
@media (prefers-reduced-motion: reduce) {
  .ui-carregando:not(.ui-carregando--parado) .ui-carregando__passo {
    animation: none;
  }

  .ui-carregando:not(.ui-carregando--parado) .ui-carregando__passo--3 {
    opacity: 1;
  }
}
</style>
