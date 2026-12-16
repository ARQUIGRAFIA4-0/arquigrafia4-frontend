<template>
  <RouterLink
    v-if="decisao"
    :to="{ name: 'guia-estilo-decisoes', hash: `#${decisao}` }"
    class="guia-estilo-selo guia-estilo-selo--link"
    :class="`guia-estilo-selo--${tipo}`"
  >
    {{ rotulo }} · {{ decisao }}
  </RouterLink>
  <span v-else class="guia-estilo-selo" :class="`guia-estilo-selo--${tipo}`">
    {{ rotulo }}
  </span>
</template>

<script setup>
import { computed } from "vue";

defineOptions({ name: "GuiaEstiloSelo" });

const props = defineProps({
  tipo: {
    type: String,
    required: true,
    validator: (value) =>
      ["provisorio", "diverge", "fora", "decidido"].includes(value),
  },
  // Id de uma decisão em src/views/GuiaEstilo/decisoes.js; o selo vira link.
  decisao: {
    type: String,
    default: "",
  },
});

const ROTULOS = {
  provisorio: "provisório",
  diverge: "diverge do Figma",
  fora: "fora do Figma",
  decidido: "decidido",
};

const rotulo = computed(() => ROTULOS[props.tipo]);
</script>

<style scoped>
.guia-estilo-selo {
  display: inline-block;
  padding: 0 var(--espaco-pp);
  border: var(--bs-border-width) solid currentColor;
  border-radius: var(--bs-border-radius-pill);
  font-size: var(--rotulo-fs);
  font-weight: var(--rotulo-fw);
  line-height: var(--rotulo-lh);
  font-variation-settings: var(--fonte-9pt);
  white-space: nowrap;
}

.guia-estilo-selo--link {
  text-decoration: none;
}

.guia-estilo-selo--link:hover {
  text-decoration: underline;
}

.guia-estilo-selo--link:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

.guia-estilo-selo--provisorio {
  color: var(--Azul_E);
  background-color: var(--Azul_C);
}

.guia-estilo-selo--diverge {
  color: var(--Negativo_E);
  background-color: var(--Negativo_C);
}

.guia-estilo-selo--fora {
  color: var(--Cinza_M);
  background-color: var(--Off_white);
}

.guia-estilo-selo--decidido {
  color: var(--Positivo_E);
  background-color: var(--Positivo_C);
}
</style>
