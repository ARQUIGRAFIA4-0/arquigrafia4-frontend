<script setup>
import { useRouter } from "vue-router";

/**
 * Menu de abas da área "Explore" (Acervo / Coleções / Lab / Rede).
 *
 * - `active`: chave da aba atual.
 * - `@reselect`: se informado, é chamado ao clicar na aba já ativa no lugar
 *   da navegação padrão (ex.: limpar filtros da página atual).
 * - `flush`: remove o padding horizontal, para páginas cujo container já o aplica.
 *
 * O espaçamento abaixo das abas pode ser ajustado com a variável CSS
 * `--explore-tabs-spacing` (padrão 12px).
 */
const props = defineProps({
  active: {
    type: String,
    required: true,
  },
  flush: {
    type: Boolean,
    default: false,
  },
  onReselect: {
    type: Function,
    default: null,
  },
});

const TABS = [
  { key: "acervo", label: "Acervo", to: "/explore/acervo/mosaic" },
  { key: "colecoes", label: "Coleções", to: "/explore/colecoes" },
  { key: "lab", label: "Lab", to: "/explore/lab" },
  { key: "rede", label: "Rede", to: "/explore/rede" },
];

const router = useRouter();

function handleClick(tab) {
  if (tab.key === props.active && props.onReselect) {
    props.onReselect(tab.key);
    return;
  }
  router.push(tab.to);
}
</script>

<template>
  <nav class="explore-tabs" :class="{ 'explore-tabs--flush': flush }" aria-label="Seções do Explore">
    <ul class="nav nav-underline explore-tabs__nav">
      <li v-for="tab in TABS" :key="tab.key" class="nav-item">
        <button
          type="button"
          :class="['nav-link', { active: active === tab.key }]"
          :aria-current="active === tab.key ? 'page' : undefined"
          :data-label="tab.label"
          :data-cy="`explore-tab-${tab.key}`"
          @click="handleClick(tab)"
        >
          {{ tab.label }}
        </button>
      </li>
    </ul>
  </nav>
</template>

<style lang="scss" scoped>
$breakpoint-md: 768px;

.explore-tabs {
  display: flex;
  justify-content: flex-start;
  padding-left: 1rem;
  padding-right: 1rem;

  @media (min-width: #{$breakpoint-md}) {
    padding-left: 50px;
    padding-right: 50px;
  }

  &--flush {
    padding-left: 0;
    padding-right: 0;

    @media (min-width: #{$breakpoint-md}) {
      padding-left: 0;
      padding-right: 0;
    }
  }
}

.explore-tabs__nav {
  max-width: 560px;
  margin-bottom: var(--explore-tabs-spacing, 12px);
}
</style>
