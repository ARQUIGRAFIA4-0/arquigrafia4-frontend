<template>
  <div
    class="ui-acordeon-item"
    :class="{
      'ui-acordeon-item--aberto': aberto,
      'ui-acordeon-item--interno': contexto.interno.value,
    }"
  >
    <component :is="`h${nivel}`" class="ui-acordeon-item__cabecalho">
      <button
        :id="idBotao"
        type="button"
        class="ui-acordeon-item__botao"
        :aria-expanded="aberto ? 'true' : 'false'"
        :aria-controls="idPainel"
        @click="contexto.alternar(id)"
      >
        <span class="ui-acordeon-item__titulo">
          <slot name="titulo">{{ titulo }}</slot>
        </span>
        <UiIcone
          nome="chevron-down"
          tamanho="var(--acordeon-chevron)"
          class="ui-acordeon-item__chevron"
        />
      </button>
    </component>
    <div v-show="aberto" :id="idPainel" class="ui-acordeon-item__painel">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { computed, inject, useId } from "vue";
import { CONTEXTO_ACORDEON } from "./contextoAcordeon.js";
import UiIcone from "./UiIcone.vue";

defineOptions({ name: "UiAcordeonItem" });

const props = defineProps({
  // Identifica o item na lista de abertos do UiAcordeon.
  id: {
    type: String,
    required: true,
  },
  // Texto do cabeçalho; o slot "titulo" aceita itálico e outras marcações.
  titulo: {
    type: String,
    default: "",
  },
  // Nível do título na página, para a navegação por títulos do leitor de tela.
  nivel: {
    type: Number,
    default: 3,
    validator: (valor) => valor >= 2 && valor <= 6,
  },
});

const contexto = inject(CONTEXTO_ACORDEON);

const aberto = computed(() => contexto.estaAberto(props.id));

const base = useId();
const idBotao = `${base}-botao`;
const idPainel = `${base}-painel`;
</script>

<style scoped>
/* Item do Acordeon do LINA: linha Cinza_M em cima, título e chevron de 24px.
   Interação: dec-38. */
.ui-acordeon-item {
  border-top: var(--acordeon-borda) solid var(--Cinza_M);
}

.ui-acordeon-item__cabecalho {
  margin: 0;
  color: var(--Preto);
  font-size: var(--h2-fs);
  font-weight: var(--h2-fw);
  line-height: var(--h2-lh);
}

.ui-acordeon-item--interno .ui-acordeon-item__cabecalho {
  font-size: var(--h3-fs);
  font-weight: var(--h3-fw);
  line-height: var(--h3-lh);
}

.ui-acordeon-item__botao {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--espaco-m);
  width: 100%;
  min-height: var(--acordeon-altura);
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}

.ui-acordeon-item--interno .ui-acordeon-item__botao {
  min-height: var(--acordeon-altura-interno);
}

.ui-acordeon-item__chevron {
  color: var(--Cinza_M);
  transition: transform 0.2s ease;
}

/* Só o do próprio cabeçalho: os itens de um subnível têm o seu. */
.ui-acordeon-item--aberto
  > .ui-acordeon-item__cabecalho
  .ui-acordeon-item__chevron {
  transform: rotate(180deg);
}

.ui-acordeon-item__botao:hover,
.ui-acordeon-item__botao:hover .ui-acordeon-item__chevron {
  color: var(--Laranja_E);
}

/* Por dentro: a linha ocupa a largura toda, e o contorno não pode vazar. */
.ui-acordeon-item__botao:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: calc(-1 * var(--foco-largura));
}

.ui-acordeon-item__painel {
  display: flex;
  flex-direction: column;
  gap: var(--acordeon-espaco);
  padding: 0 0 var(--acordeon-espaco) var(--acordeon-recuo);
}

.ui-acordeon-item--interno .ui-acordeon-item__painel {
  padding-left: 0;
}

@media (prefers-reduced-motion: reduce) {
  .ui-acordeon-item__chevron {
    transition: none;
  }
}
</style>
