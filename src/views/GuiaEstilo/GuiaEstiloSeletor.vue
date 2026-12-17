<template>
  <div class="guia-estilo-seletor">
    <section class="guia-estilo-seletor__secao" data-cy="guia-estilo-seletor">
      <h2>UiSeletor</h2>
      <p>
        Componente <strong>Seletor</strong> do LINA (nó 2462:612), o botão de
        rádio. Arquivo: <code>src/components/ui/UiSeletor.vue</code>.
      </p>
      <p>
        Escolhe uma opção entre várias. As opções de um grupo usam o mesmo
        <code>name</code> e o mesmo <code>v-model</code>. Clicar no texto também
        marca a opção, e as setas do teclado trocam a opção dentro do grupo.
      </p>

      <fieldset
        class="guia-estilo-seletor__grupo"
        data-cy="guia-estilo-seletor-grupo"
      >
        <legend>Tipo de imagem</legend>
        <UiSeletor
          v-for="opcao in OPCOES"
          :key="opcao.valor"
          v-model="tipo"
          name="guia-estilo-tipo"
          :valor="opcao.valor"
          :texto="opcao.texto"
          :disabled="opcao.inativo"
        />
      </fieldset>
      <p class="guia-estilo-seletor__valor" data-cy="guia-estilo-seletor-valor">
        v-model: <code>{{ tipo }}</code>
      </p>
      <pre class="guia-estilo-seletor__trecho"><code>{{ TRECHO }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-seletor__api">
          <thead>
            <tr>
              <th scope="col">Figma</th>
              <th scope="col">Código</th>
              <th scope="col">Observação</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="linha in API" :key="linha.codigo">
              <td>{{ linha.figma }}</td>
              <td>
                <code>{{ linha.codigo }}</code>
              </td>
              <td>{{ linha.obs }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section
      class="guia-estilo-seletor__secao"
      data-cy="guia-estilo-seletor-estados"
    >
      <h2>Estados</h2>
      <div class="guia-estilo-seletor__grade">
        <figure
          v-for="estado in ESTADOS"
          :key="estado.id"
          class="guia-estilo-seletor__exemplo"
          :data-cy="`guia-estilo-seletor-${estado.id}`"
        >
          <UiSeletor
            v-model="marcados[estado.id]"
            valor="sim"
            texto="Rótulo"
            :name="`guia-estilo-estado-${estado.id}`"
            :disabled="estado.inativo"
          />
          <figcaption>
            <span class="guia-estilo-seletor__figma">{{ estado.figma }}</span>
            <code>{{ estado.trecho }}</code>
          </figcaption>
        </figure>
      </div>
      <p class="guia-estilo-seletor__nota">
        <GuiaEstiloSelo tipo="decidido" decisao="dec-19" />
        O Figma só tem o inativo sem marcação. Marcado e inativo, o ponto também
        fica em Cinza_C. O cursor vira o de bloqueio.
        <GuiaEstiloSelo tipo="decidido" decisao="dec-27" />
      </p>
    </section>

    <section class="guia-estilo-seletor__secao">
      <h2>Medidas</h2>
      <ul>
        <li>Círculo de 12px, com borda de 1px em Preto e fundo Branco.</li>
        <li>Marcado: ponto de 8px em Preto, no centro.</li>
        <li>
          Texto no estilo rótulo (12px no desktop, 10px no mobile), em Cinza_E,
          a 8px do círculo.
          <GuiaEstiloSelo tipo="decidido" decisao="dec-18" />
        </li>
      </ul>
    </section>

    <section class="guia-estilo-seletor__secao">
      <h2>Hover <GuiaEstiloSelo tipo="decidido" decisao="dec-20" /></h2>
      <p>
        Só o cursor muda, no círculo e no texto. O desenho do controle fica
        igual, para não parecer marcado antes do clique.
      </p>
    </section>

    <section class="guia-estilo-seletor__secao">
      <h2>Foco</h2>
      <p>
        Segue o
        <RouterLink :to="{ name: 'guia-estilo-tokens' }"
          >padrão de foco</RouterLink
        >
        do Design System, desenhado em volta do círculo. Use Tab e as setas nos
        exemplos acima para conferir.
      </p>
    </section>

    <section class="guia-estilo-seletor__secao">
      <h2>Ainda não existe</h2>
      <ul>
        <li>
          A variante dos filtros da Rede e do Acervo, com texto de 14px a 12px
          do círculo. Entra junto com os filtros.
        </li>
        <li>
          Os botões de rádio atuais do site ainda não usam este componente; a
          troca vem depois.
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";
import GuiaEstiloSelo from "@/components/guiaEstilo/GuiaEstiloSelo.vue";
import UiSeletor from "@/components/ui/UiSeletor.vue";

defineOptions({ name: "GuiaEstiloSeletor" });

const tipo = ref("fotografia");

const OPCOES = [
  { valor: "fotografia", texto: "Fotografia" },
  { valor: "desenho", texto: "Desenho" },
  { valor: "maquete", texto: "Maquete" },
  { valor: "video", texto: "Vídeo (inativo)", inativo: true },
];

const TRECHO = `<fieldset>
  <legend>Tipo de imagem</legend>
  <UiSeletor v-model="tipo" name="tipo" valor="fotografia" texto="Fotografia" />
  <UiSeletor v-model="tipo" name="tipo" valor="desenho" texto="Desenho" />
  <UiSeletor v-model="tipo" name="tipo" valor="video" texto="Vídeo" disabled />
</fieldset>`;

const ESTADOS = [
  {
    id: "ativo",
    figma: "Estado=ativo",
    marcado: false,
    inativo: false,
    trecho: '<UiSeletor v-model="tipo" valor="a" texto="Rótulo" />',
  },
  {
    id: "selecionado",
    figma: "Estado=selecionado",
    marcado: true,
    inativo: false,
    trecho: "(quando o v-model é igual ao valor)",
  },
  {
    id: "inativo",
    figma: "Estado=inativo",
    marcado: false,
    inativo: true,
    trecho: "<UiSeletor … disabled />",
  },
  {
    id: "inativo-selecionado",
    figma: "— (inativo e marcado)",
    marcado: true,
    inativo: true,
    trecho: "<UiSeletor … disabled />",
  },
];

// Cada exemplo tem o seu v-model, para continuar interativo.
const marcados = ref(
  Object.fromEntries(ESTADOS.map((e) => [e.id, e.marcado ? "sim" : null])),
);

const API = [
  {
    figma: "Estado selecionado",
    codigo: 'v-model="variavel"',
    obs: "Marcado quando o v-model é igual ao valor da opção.",
  },
  {
    figma: "—",
    codigo: 'valor="..."',
    obs: "Obrigatório. Valor que a opção põe no v-model.",
  },
  {
    figma: "Estado inativo",
    codigo: "disabled",
    obs: "Atributo nativo do HTML. Borda, ponto e texto em Cinza_C.",
  },
  {
    figma: "— (texto das telas)",
    codigo: 'texto="Rótulo"',
    obs: "Sem texto, informe um aria-label.",
  },
  {
    figma: "—",
    codigo: 'name="grupo"',
    obs: "O mesmo em todas as opções do grupo. Vai para o input, como id, required e aria-*.",
  },
];
</script>

<style scoped>
.guia-estilo-seletor {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-xg);
}

.guia-estilo-seletor__secao {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-m);
}

.guia-estilo-seletor__secao h2,
.guia-estilo-seletor__secao p,
.guia-estilo-seletor__secao ul {
  margin: 0;
}

.guia-estilo-seletor__secao h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
}

.guia-estilo-seletor__grupo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--espaco-p);
  margin: 0;
}

.guia-estilo-seletor__grupo legend {
  margin-bottom: var(--espaco-pp);
  font-size: var(--p-fs);
  line-height: var(--p-lh);
}

.guia-estilo-seletor__valor,
.guia-estilo-seletor__nota {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
  color: var(--Cinza_E);
  font-size: var(--rotulo-fs);
}

.guia-estilo-seletor__grade {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
  gap: var(--espaco-g);
}

.guia-estilo-seletor__exemplo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--espaco-pp);
  margin: 0;
}

.guia-estilo-seletor__exemplo figcaption {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-ppp);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-seletor__figma {
  color: var(--Cinza_M);
}

.guia-estilo-seletor__trecho {
  margin: 0;
  padding: var(--espaco-m);
  background-color: var(--Off_white);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-seletor__api {
  font-size: var(--p-fs);
}
</style>
