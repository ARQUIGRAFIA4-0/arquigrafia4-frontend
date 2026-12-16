<template>
  <div class="guia-estilo-decisoes" data-cy="guia-estilo-decisoes">
    <section class="guia-estilo-decisoes__secao">
      <h2>Decisões</h2>
      <p>
        Quando o Figma não define um detalhe, ou quando o código difere dele de
        propósito, a decisão fica registrada aqui: o que o Figma diz, o que foi
        adotado, em que circunstância e por quê. Nas outras páginas do guia, o
        selo <GuiaEstiloSelo tipo="decidido" /> leva à decisão correspondente.
      </p>
      <p>
        Para mudar uma decisão, acrescente uma nova no fim de
        <code>src/views/GuiaEstilo/decisoes.js</code> e diga qual ela substitui.
      </p>
    </section>

    <article
      v-for="decisao in DECISOES"
      :id="decisao.id"
      :key="decisao.id"
      class="guia-estilo-decisoes__item"
      :class="{
        'guia-estilo-decisoes__item--alvo': route.hash === `#${decisao.id}`,
      }"
    >
      <h3 class="guia-estilo-decisoes__titulo">
        <span class="guia-estilo-decisoes__id">{{ decisao.id }}</span>
        {{ decisao.titulo }}
      </h3>
      <p class="guia-estilo-decisoes__data">{{ decisao.data }}</p>
      <dl class="guia-estilo-decisoes__campos">
        <template v-for="campo in CAMPOS" :key="campo.chave">
          <div v-if="decisao[campo.chave]" class="guia-estilo-decisoes__campo">
            <dt>{{ campo.rotulo }}</dt>
            <dd>{{ decisao[campo.chave] }}</dd>
          </div>
        </template>
      </dl>
      <RouterLink
        v-if="decisao.pagina"
        :to="{ name: decisao.pagina }"
        class="guia-estilo-decisoes__pagina"
        >Ver no guia</RouterLink
      >
    </article>
  </div>
</template>

<script setup>
import { nextTick, onMounted, watch } from "vue";
import { useRoute } from "vue-router";
import GuiaEstiloSelo from "@/components/guiaEstilo/GuiaEstiloSelo.vue";
import { DECISOES } from "@/views/GuiaEstilo/decisoes.js";

defineOptions({ name: "GuiaEstiloDecisoes" });

const CAMPOS = [
  { chave: "figma", rotulo: "O que o Figma diz" },
  { chave: "adotado", rotulo: "O que foi adotado" },
  { chave: "circunstancia", rotulo: "Circunstância" },
  { chave: "motivo", rotulo: "Por quê" },
  { chave: "onde", rotulo: "Onde se aplica" },
  { chave: "rever", rotulo: "Rever se" },
];

const route = useRoute();

// O router não rola até o #hash nesta página (src/router/index.js); a rolagem
// acontece aqui, depois que as decisões estão na tela.
function mostrarDecisao() {
  if (!route.hash) return;
  document.getElementById(route.hash.slice(1))?.scrollIntoView();
}

onMounted(mostrarDecisao);
watch(
  () => route.hash,
  () => nextTick(mostrarDecisao),
);
</script>

<style scoped>
.guia-estilo-decisoes {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-gg);
}

.guia-estilo-decisoes__secao {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-m);
}

.guia-estilo-decisoes__secao h2,
.guia-estilo-decisoes__secao p {
  margin: 0;
}

/* A margem de rolagem desconta o cabeçalho fixo do site (botão + 16px acima e
   abaixo) e deixa um respiro. */
.guia-estilo-decisoes__item {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-pp);
  padding: var(--espaco-m);
  border-top: var(--bs-border-width) solid var(--Cinza_C);
  scroll-margin-top: calc(
    var(--control-height-mobile) + 2 * var(--espaco-m) + var(--espaco-g)
  );
}

.guia-estilo-decisoes__item--alvo {
  background-color: var(--Laranja_C);
}

.guia-estilo-decisoes__titulo {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--espaco-pp);
  margin: 0;
}

.guia-estilo-decisoes__id,
.guia-estilo-decisoes__data {
  color: var(--Cinza_M);
  font-size: var(--rotulo-fs);
  font-weight: var(--rotulo-fw);
  line-height: var(--rotulo-lh);
  font-variation-settings: var(--fonte-9pt);
}

.guia-estilo-decisoes__data {
  margin: 0;
}

.guia-estilo-decisoes__campos {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-p);
  margin: 0;
}

.guia-estilo-decisoes__campo dt {
  color: var(--Cinza_E);
  font-size: var(--rotulo-fs);
  font-weight: 700;
  line-height: var(--rotulo-lh);
}

.guia-estilo-decisoes__campo dd {
  margin: 0;
  font-size: var(--p-fs);
  line-height: var(--p-lh);
}

.guia-estilo-decisoes__pagina {
  align-self: flex-start;
  color: var(--Laranja_E);
  font-size: var(--p-fs);
}

.guia-estilo-decisoes__pagina:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

@media (min-width: 768px) {
  .guia-estilo-decisoes__item {
    scroll-margin-top: calc(
      var(--control-height-desk) + 2 * var(--espaco-m) + var(--espaco-g)
    );
  }
}
</style>
