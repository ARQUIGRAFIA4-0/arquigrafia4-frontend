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
      <g
        v-for="(trechos, indice) in PASSOS"
        :key="indice"
        class="ui-carregando__passo"
        :class="[
          `ui-carregando__passo--${indice + 2}`,
          { 'ui-carregando__passo--fixo': passo === indice + 2 },
        ]"
      >
        <path
          v-for="trecho in trechos"
          :key="trecho.d"
          :d="trecho.d"
          :class="
            trecho.cheio ? 'ui-carregando__cheio' : 'ui-carregando__trecho'
          "
        />
      </g>
    </svg>
    <span class="visually-hidden">{{ texto }}</span>
  </span>
</template>

<script>
// A marca do Arquigrafia, como no loading-icone do LINA: o passo 1 é só o trilho
// em Azul_C; cada passo seguinte é o desenho do Figma em Azul_M.
const MARCA = "M60 60V12H12V87H72";
const DIREITA = { d: "M60 60V12" };
const TOPO = { d: "M60 12H12" };
const PASSOS = [
  [DIREITA],
  [TOPO, DIREITA],
  [
    TOPO,
    DIREITA,
    {
      d: "M7.725 87V91.275H16.275V87H12H7.725ZM12 12H7.725V87H12H16.275V12H12Z",
      cheio: true,
    },
  ],
  [{ d: MARCA }],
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
.ui-carregando__trecho {
  fill: none;
  stroke-width: 8.55;
}

.ui-carregando__trilho {
  stroke: var(--Azul_C);
}

.ui-carregando__trecho {
  stroke: var(--Azul_M);
  stroke-linecap: square;
}

.ui-carregando__passo:last-child .ui-carregando__trecho {
  stroke-linecap: butt;
}

.ui-carregando__cheio {
  fill: var(--Azul_M);
}

/* Cada passo aparece na sua quinta parte do ciclo. */
.ui-carregando__passo {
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
