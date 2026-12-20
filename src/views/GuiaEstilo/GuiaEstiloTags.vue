<template>
  <div class="guia-estilo-tags">
    <section class="guia-estilo-tags__secao" data-cy="guia-estilo-tag">
      <h2>UiTag</h2>
      <p>
        Componente <strong>Tag</strong> do LINA (nó 175:5623, página Tags).
        Arquivo: <code>src/components/ui/UiTag.vue</code>.
      </p>
      <p>
        Um termo curto, com rótulo opcional à esquerda e X opcional à direita. A
        tag pode ser só exibição, um botão, um link ou ter o X para remover:
        nunca as duas coisas, para não haver um botão dentro de outro.
      </p>

      <div class="guia-estilo-tags__controles">
        <UiToggle v-model="comRotulo" texto="Rótulo" />
      </div>

      <div class="table-responsive">
        <table class="table guia-estilo-tags__matriz">
          <thead>
            <tr>
              <th scope="col">Estado</th>
              <th scope="col">Sem X</th>
              <th scope="col">Com X</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="estado in ESTADOS" :key="estado">
              <th scope="row">
                <code>{{ estado }}</code>
              </th>
              <td>
                <UiTag
                  :data-cy="`guia-estilo-tag-${estado}`"
                  :estado="estado"
                  :rotulo="comRotulo ? 'Autoria:' : ''"
                  texto="Pietro Maria Bardi"
                />
              </td>
              <td>
                <UiTag
                  v-if="estado !== 'indisponivel'"
                  :data-cy="`guia-estilo-tag-${estado}-x`"
                  :estado="estado"
                  :rotulo="comRotulo ? 'Autoria:' : ''"
                  texto="Pietro Maria Bardi"
                  removivel
                  @remover="evento = `remover (${estado})`"
                />
                <span v-else>—</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p class="guia-estilo-tags__legenda" data-cy="guia-estilo-tag-evento">
        Último evento: <code>{{ evento || "nenhum" }}</code>
      </p>

      <pre class="guia-estilo-tags__trecho"><code>{{ TRECHO }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-tags__api">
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

    <section class="guia-estilo-tags__secao">
      <h2>Outros usos</h2>
      <div class="guia-estilo-tags__exemplos">
        <figure
          class="guia-estilo-tags__exemplo"
          data-cy="guia-estilo-tag-card"
        >
          <div class="guia-estilo-tags__linha">
            <UiTag
              v-for="termo in TERMOS_CARD"
              :key="termo"
              :texto="termo"
              contexto="card"
            />
          </div>
          <figcaption>
            <code>contexto="card"</code>: 24px, em Cinza_M, dentro dos cards.
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-tags__exemplo"
          data-cy="guia-estilo-tag-clicaveis"
        >
          <div class="guia-estilo-tags__linha">
            <UiTag
              data-cy="guia-estilo-tag-clicavel"
              texto="Fruição urbana"
              clicavel
              @click="cliques += 1"
            />
            <UiTag
              data-cy="guia-estilo-tag-clicavel-selecionada"
              texto="Modernismo"
              estado="selecionado"
              clicavel
              @click="cliques += 1"
            />
            <UiTag
              data-cy="guia-estilo-tag-clicavel-indisponivel"
              texto="Paisagem"
              estado="indisponivel"
              clicavel
              @click="cliques += 1"
            />
            <UiTag
              data-cy="guia-estilo-tag-link"
              texto="ver decisões"
              :para="{ name: 'guia-estilo-decisoes' }"
            />
          </div>
          <figcaption>
            <code>clicavel</code> (botão) e <code>para</code> (link). Cliques:
            <code data-cy="guia-estilo-tag-cliques">{{ cliques }}</code>
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-tags__exemplo"
          data-cy="guia-estilo-tag-longa"
        >
          <div class="guia-estilo-tags__estreito">
            <UiTag
              texto="Visualização de dados urbanos e imaginário da cidade"
            />
          </div>
          <figcaption>
            Texto longo numa largura de 160px: uma linha, com reticências.
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="guia-estilo-tags__secao">
      <h2>Medidas</h2>
      <ul>
        <li>
          Livre: 32px de altura, no desktop e no celular, com 12px nas laterais.
          Card: 24px de altura, com 8px nas laterais.
        </li>
        <li>
          Borda de 1px, por dentro do padding, e raio de 2px. Texto no estilo
          rótulo: 12px no desktop e 10px no celular.
        </li>
        <li>
          Rótulo a 5px do texto. X de 13px no desktop e 10px no celular, a 9px
          do texto.
        </li>
        <li>
          Disponível: contorno e texto Cinza_E. Selecionada: fundo Laranja_E e
          texto Branco. Indisponível: fundo Off_white, contorno e texto Cinza_C,
          sem X. Card: contorno e texto Cinza_M.
        </li>
      </ul>
    </section>

    <section class="guia-estilo-tags__secao">
      <h2>
        Interação
        <GuiaEstiloSelo tipo="decidido" decisao="dec-30" />
      </h2>
      <p>
        A tag clicável disponível fica com contorno e texto Laranja_E no hover;
        na selecionada, só o cursor muda. O X tem área de toque de 24px e, no
        hover, só o cursor muda. O foco é o contorno Laranja_E, e Branco no X da
        tag selecionada. A indisponível clicável fica desativada. O texto fica
        numa linha só, com reticências se não couber.
      </p>
    </section>

    <section class="guia-estilo-tags__secao" data-cy="guia-estilo-grupo">
      <h2>UiGrupoTags</h2>
      <p>
        Componente <strong>Container Tags</strong> do LINA (nó 5520:168).
        Arquivo: <code>src/components/ui/UiGrupoTags.vue</code>.
      </p>
      <p>
        Uma lista de tags em linhas que quebram, com 8px entre elas. Recebe as
        tags como dados e avisa o que foi removido ou clicado. Depois de remover
        uma tag pelo X, o foco vai para o X da tag que ficou no lugar.
      </p>
      <div class="guia-estilo-tags__exemplos">
        <figure
          class="guia-estilo-tags__exemplo guia-estilo-tags__exemplo--largo"
          data-cy="guia-estilo-grupo-filtros"
        >
          <UiGrupoTags
            :tags="filtros"
            estado="selecionado"
            removiveis
            aria-label="Filtros da busca"
            @remover="removerFiltro"
            @vazio="filtrosVazios = true"
          />
          <p v-if="!filtros.length" class="guia-estilo-tags__legenda">
            Nenhum filtro.
          </p>
          <UiButton
            :hierarquia="2"
            :destaque="false"
            texto="Restaurar filtros"
            data-cy="guia-estilo-grupo-restaurar"
            @click="restaurarFiltros"
          />
          <figcaption>
            Removíveis e selecionadas, com rótulo, como os filtros da busca
            avançada. Evento vazio:
            <code data-cy="guia-estilo-grupo-vazio">{{ filtrosVazios }}</code>
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-tags__exemplo guia-estilo-tags__exemplo--largo"
          data-cy="guia-estilo-grupo-assuntos"
        >
          <UiGrupoTags
            :tags="ASSUNTOS"
            clicaveis
            aria-label="Tags da imagem"
            @clique="assunto = $event.texto"
          />
          <figcaption>
            Clicáveis, como os assuntos da imagem. Último clique:
            <code data-cy="guia-estilo-grupo-clique">{{
              assunto || "nenhum"
            }}</code>
          </figcaption>
        </figure>
      </div>
      <pre
        class="guia-estilo-tags__trecho"
      ><code>{{ TRECHO_GRUPO }}</code></pre>
    </section>

    <section class="guia-estilo-tags__secao" data-cy="guia-estilo-campo">
      <h2>
        UiCampoTags
        <GuiaEstiloSelo tipo="decidido" decisao="dec-31" />
      </h2>
      <p>
        A composição <strong>Tags</strong> da página Entrada de dado do LINA (nó
        5180:2696). Arquivo: <code>src/components/ui/UiCampoTags.vue</code>.
      </p>
      <p>
        Uma entrada de dado com sugestões e, 12px abaixo, as tags escolhidas,
        selecionadas e com X. Uma tag repetida não entra, e as escolhidas saem
        das sugestões. Ao remover a última tag, o foco volta ao campo. Quem usa
        busca as sugestões a partir do texto digitado.
      </p>
      <div class="guia-estilo-tags__exemplos">
        <figure
          class="guia-estilo-tags__exemplo guia-estilo-tags__exemplo--largo"
          data-cy="guia-estilo-campo-temas"
        >
          <UiCampoTags
            v-model="temas"
            v-model:busca="buscaTema"
            :sugestoes="sugestoesTemas"
            titulo="Temas de interesse"
            ajuda="Os temas aparecem no seu perfil público."
            texto-adicionar="Adicionar termo"
            placeholder="Digite um tema"
            @adicionar="temaNovo = $event"
          />
          <figcaption>
            v-model:
            <code data-cy="guia-estilo-campo-modelo">{{
              temas
                .map((tema) => tema.texto + (tema.novo ? " (novo)" : ""))
                .join(", ") || "(nenhum)"
            }}</code>
            · evento adicionar:
            <code data-cy="guia-estilo-campo-novo">{{
              temaNovo || "nenhum"
            }}</code>
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-tags__exemplo"
          data-cy="guia-estilo-campo-inativo"
        >
          <UiCampoTags
            :model-value="TEMAS.slice(0, 2)"
            titulo="Tags da imagem"
            placeholder="Digite uma tag"
            disabled
          />
          <figcaption>Inativo: o campo e as tags sem X.</figcaption>
        </figure>
      </div>
      <pre
        class="guia-estilo-tags__trecho"
      ><code>{{ TRECHO_CAMPO }}</code></pre>
    </section>

    <section class="guia-estilo-tags__secao">
      <h2>Ainda não existe</h2>
      <ul>
        <li>
          Limite com "+N" ou "mostrar mais": muda de tela para tela e fica com
          cada uma; o dos cards se decide na etapa Cards.
        </li>
        <li>
          Tag que alterna entre disponível e selecionada, como as opções da
          busca no celular do Figma.
        </li>
        <li>
          As tags atuais do site (btn-tag e as tags dos cards) continuam até a
          troca geral.
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import GuiaEstiloSelo from "@/components/guiaEstilo/GuiaEstiloSelo.vue";
import UiButton from "@/components/ui/UiButton.vue";
import UiCampoTags from "@/components/ui/UiCampoTags.vue";
import UiGrupoTags from "@/components/ui/UiGrupoTags.vue";
import UiTag from "@/components/ui/UiTag.vue";
import UiToggle from "@/components/ui/UiToggle.vue";

defineOptions({ name: "GuiaEstiloTags" });

const ESTADOS = ["disponivel", "selecionado", "indisponivel"];
const TERMOS_CARD = ["Concreto", "Brise", "vidro", "modernismo"];

const comRotulo = ref(false);
const evento = ref("");
const cliques = ref(0);

const TEMAS = [
  { valor: 1, texto: "Fruição urbana" },
  { valor: 2, texto: "Modernismo" },
  { valor: 3, texto: "Concreto" },
  { valor: 4, texto: "Conífera" },
  { valor: 5, texto: "Conjunto habitacional" },
  { valor: 6, texto: "Conjunto residencial" },
  { valor: 7, texto: "Imaginário urbano" },
  { valor: 8, texto: "Percursos urbanos" },
];

const temas = ref(TEMAS.slice(0, 2));
const buscaTema = ref("");
const temaNovo = ref("");

const semAcento = (texto) =>
  texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

// Aqui o filtro é local; numa tela, viria da API.
const sugestoesTemas = computed(() => {
  const termo = semAcento(buscaTema.value.trim());
  if (!termo) return [];
  return TEMAS.filter((tema) => semAcento(tema.texto).includes(termo));
});

const TRECHO_CAMPO = `<UiCampoTags
  v-model="temas"
  v-model:busca="busca"
  :sugestoes="sugestoes"
  titulo="Temas de interesse"
  texto-adicionar="Adicionar termo"
  placeholder="Digite um tema"
  @adicionar="criarTermo"
/>`;

const FILTROS = [
  { valor: "agente", rotulo: "Agente:", texto: "Pietro Maria Bardi" },
  { valor: "assunto", rotulo: "Assunto:", texto: "fruição pública" },
  { valor: "contexto", rotulo: "Contexto:", texto: "Guarani-M’bya" },
  { valor: "praca", texto: "Praça" },
  { valor: "concreto", texto: "Concreto" },
  { valor: "autoconstrucao", texto: "Autoconstrução" },
];
const ASSUNTOS = [
  { valor: 1, texto: "Fruição urbana" },
  { valor: 2, texto: "Modernismo" },
  { valor: 3, texto: "Paisagem" },
  { valor: 4, texto: "Coletivo" },
  { valor: 5, texto: "Espaço público" },
];

const filtros = ref([...FILTROS]);
const filtrosVazios = ref(false);
const assunto = ref("");

const removerFiltro = (filtro) => {
  filtros.value = filtros.value.filter((item) => item.valor !== filtro.valor);
};

const restaurarFiltros = () => {
  filtros.value = [...FILTROS];
  filtrosVazios.value = false;
};

const TRECHO_GRUPO = `<UiGrupoTags
  :tags="filtros"
  estado="selecionado"
  removiveis
  aria-label="Filtros da busca"
  @remover="removerFiltro"
/>

<UiGrupoTags :tags="assuntos" clicaveis @clique="buscarAssunto" />`;

const TRECHO = `<UiTag texto="Concreto" contexto="card" />

<UiTag texto="Fruição urbana" clicavel @click="buscarAssunto(assunto)" />

<UiTag
  rotulo="Agente:"
  texto="Pietro Maria Bardi"
  estado="selecionado"
  removivel
  @remover="removerFiltro(filtro)"
/>`;

const API = [
  {
    figma: "estado=disponível / selecionado / indisponível",
    codigo: 'estado="disponivel | selecionado | indisponivel"',
    obs: "Sem acento no código. Padrão: disponivel.",
  },
  {
    figma: "contexto=livre / card",
    codigo: 'contexto="livre | card"',
    obs: "Card: 24px, em Cinza_M, só disponível.",
  },
  {
    figma: "rótulo=on",
    codigo: 'rotulo="Autoria:"',
    obs: "Prefixo no mesmo estilo, a 5px do texto.",
  },
  {
    figma: "ícone dir=on",
    codigo: "removivel",
    obs: 'X "Remover …", que dispara o evento remover. Não existe na indisponível nem no card.',
  },
  {
    figma: "dispositivo=desktop / mobile",
    codigo: "automático (768px)",
    obs: "Muda o tamanho do texto e do X.",
  },
  {
    figma: "—",
    codigo: "clicavel",
    obs: "A tag vira um botão; o @click vai para ele.",
  },
  {
    figma: "—",
    codigo: 'para="rota"',
    obs: "A tag vira um link de rota.",
  },
];
</script>

<style scoped>
.guia-estilo-tags {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-xg);
}

.guia-estilo-tags__secao {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-m);
}

.guia-estilo-tags__secao h2,
.guia-estilo-tags__secao p,
.guia-estilo-tags__secao ul {
  margin: 0;
}

.guia-estilo-tags__secao h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
}

.guia-estilo-tags__matriz td,
.guia-estilo-tags__matriz th {
  vertical-align: middle;
}

.guia-estilo-tags__exemplos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: var(--espaco-gg);
}

.guia-estilo-tags__exemplo {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-pp);
  min-width: 0;
  margin: 0;
}

.guia-estilo-tags__exemplo--largo {
  grid-column: 1 / -1;
}

.guia-estilo-tags__exemplo > .ui-button {
  align-self: flex-start;
}

.guia-estilo-tags__linha {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espaco-pp);
}

.guia-estilo-tags__estreito {
  width: 160px;
}

.guia-estilo-tags__exemplo figcaption,
.guia-estilo-tags__legenda {
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-tags__trecho {
  margin: 0;
  padding: var(--espaco-m);
  background-color: var(--Off_white);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-tags__api {
  font-size: var(--p-fs);
}
</style>
