<template>
  <div class="guia-estilo-abas">
    <section class="guia-estilo-abas__secao" data-cy="guia-estilo-abas-pagina">
      <h2>UiAbas</h2>
      <p>
        Componentes <strong>item_tab_txt</strong> e
        <strong>tab_horizontal_txt</strong> do LINA (nós 2353:1212 e 2053:2065).
        Arquivo: <code>src/components/ui/UiAbas.vue</code>.
      </p>
      <p>
        Abas de texto para navegar entre páginas. A aba da página atual fica
        selecionada sozinha. Quando as abas não cabem na largura, a faixa rola
        para o lado, como na página Sobre mobile do Interfaces.
      </p>

      <div class="guia-estilo-abas__amostra" data-cy="guia-estilo-abas-exemplo">
        <UiAbas :itens="ITENS_EXEMPLO" aria-label="Exemplo de abas" />
      </div>
      <pre class="guia-estilo-abas__trecho"><code>{{ TRECHO_ABAS }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-abas__api">
          <thead>
            <tr>
              <th scope="col">Figma</th>
              <th scope="col">Código</th>
              <th scope="col">Observação</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="linha in API" :key="linha.figma">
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

    <section class="guia-estilo-abas__secao">
      <h2>Medidas</h2>
      <ul>
        <li>
          Espaço entre abas: 12px no mobile e 40px no desktop, como no Figma.
        </li>
        <li>
          No desktop, o Figma põe 20px acima da faixa de abas. O componente não
          inclui esse espaço, que fica a cargo de cada página.
          <GuiaEstiloSelo tipo="decidido" decisao="dec-10" />
        </li>
        <li>
          Aba não selecionada em Light; selecionada em ExtraBold 14px no mobile
          e Bold 20px no desktop, com linha de 3px em Laranja_E.
        </li>
        <li>
          A aba guarda a largura do texto em negrito e não muda de tamanho.
        </li>
      </ul>
    </section>

    <section class="guia-estilo-abas__secao">
      <h2>Hover <GuiaEstiloSelo tipo="decidido" decisao="dec-09" /></h2>
      <p>
        Ao passar o mouse, só a cor do texto muda para Laranja_E. O peso não
        muda, para a aba não mudar de largura.
      </p>
    </section>

    <section class="guia-estilo-abas__secao">
      <h2>Foco</h2>
      <p>
        Segue o
        <RouterLink :to="{ name: 'guia-estilo-tokens' }"
          >padrão de foco</RouterLink
        >
        do Design System. A faixa tem uma folga em volta para o contorno não ser
        cortado quando ela rola.
      </p>
    </section>

    <section class="guia-estilo-abas__secao">
      <h2>Com o menu lateral</h2>
      <p>
        No padrão da página Sobre, a mesma navegação aparece como
        <RouterLink :to="{ name: 'guia-estilo-menu-lateral' }"
          >menu lateral</RouterLink
        >
        no desktop e como abas no mobile. Os dois componentes recebem a mesma
        lista de itens, e o CSS da página mostra um ou outro em 768px, como
        neste guia.
      </p>
      <pre
        class="guia-estilo-abas__trecho"
      ><code>{{ TRECHO_LAYOUT }}</code></pre>
    </section>

    <section class="guia-estilo-abas__secao" data-cy="guia-estilo-aba-icone">
      <h2>UiAbaIcone</h2>
      <p>
        Componente <strong>item_tab_icone</strong> do LINA (nó 163:4028).
        Arquivo: <code>src/components/ui/UiAbaIcone.vue</code>. Nas telas do
        Interfaces, é o botão de ícone das barras que abrem um painel ou trocam
        de modo: informações, baixar e editar nas coleções e nos percursos, e o
        3D no mapa do Explore. Segue a aparência dessas telas.
      </p>

      <div class="guia-estilo-abas__estados">
        <figure
          v-for="exemplo in ESTADOS_ICONE"
          :key="exemplo.nome"
          class="guia-estilo-abas__estado"
          :data-cy="`guia-estilo-aba-icone-${exemplo.nome}`"
        >
          <UiAbaIcone
            :icone="exemplo.icone"
            :rotulo="exemplo.rotulo"
            :selecionado="exemplo.selecionado"
            :inativo="exemplo.inativo"
          />
          <figcaption>{{ exemplo.legenda }}</figcaption>
        </figure>
      </div>

      <p>Uma barra como a das coleções (experimente):</p>
      <div
        class="guia-estilo-abas__barra-icones"
        role="group"
        aria-label="Ações da coleção de exemplo"
        data-cy="guia-estilo-aba-icone-barra"
      >
        <UiAbaIcone
          icone="info-circle"
          rotulo="Informações da coleção"
          :selecionado="infoAberta"
          @click="infoAberta = !infoAberta"
        />
        <UiAbaIcone
          icone="cloud-download-fill"
          rotulo="Baixar coleção"
          @click="baixadas += 1"
        />
        <UiAbaIcone
          icone="pencil-square"
          rotulo="Editar coleção"
          :selecionado="editando"
          @click="editando = !editando"
        />
      </div>
      <p class="guia-estilo-abas__legenda">
        Informações:
        <code data-cy="guia-estilo-aba-icone-info">{{
          infoAberta ? "abertas" : "fechadas"
        }}</code>
        · downloads:
        <code data-cy="guia-estilo-aba-icone-baixadas">{{ baixadas }}</code>
      </p>

      <pre
        class="guia-estilo-abas__trecho"
      ><code>{{ TRECHO_ICONE }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-abas__api">
          <thead>
            <tr>
              <th scope="col">Figma</th>
              <th scope="col">Código</th>
              <th scope="col">Observação</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="linha in API_ICONE" :key="linha.codigo">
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

    <section class="guia-estilo-abas__secao">
      <h2>
        Aba de ícone: estados e medidas
        <GuiaEstiloSelo tipo="decidido" decisao="dec-37" />
      </h2>
      <ul>
        <li>
          36×36px com ícone de 24px e raio de 6px, no desktop e no celular.
        </li>
        <li>
          Ação (como baixar): sem fundo, ícone Cinza_E; no hover, o ícone fica
          Laranja_E.
        </li>
        <li>
          Alternável desligado: fundo Cinza_C, ícone Cinza_E. Ligado: fundo
          Laranja_E, ícone Branco. No hover, só o cursor muda.
        </li>
        <li>Inativo: ícone Cinza_C, sem fundo, com o cursor de bloqueio.</li>
        <li>
          Na barra, 4px entre os botões no desktop e 16px no celular, como nas
          telas.
        </li>
      </ul>
      <p>
        O LINA desenha o não selecionado em Off_white e uma versão sem destaque
        (selecionado em Cinza_M), que nenhuma tela usa. A coluna de abas de
        ícone (tab_icone) também não aparece nas telas e não virou componente.
      </p>
    </section>

    <section class="guia-estilo-abas__secao">
      <h2>Ainda não existe</h2>
      <ul>
        <li>Abas que trocam o conteúdo na mesma página, sem mudar de rota.</li>
        <li>
          As abas atuais do site ainda não usam este componente; a migração vem
          depois.
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";
import GuiaEstiloSelo from "@/components/guiaEstilo/GuiaEstiloSelo.vue";
import UiAbaIcone from "@/components/ui/UiAbaIcone.vue";
import UiAbas from "@/components/ui/UiAbas.vue";

defineOptions({ name: "GuiaEstiloAbas" });

const ITENS_EXEMPLO = [
  { titulo: "Tokens", to: { name: "guia-estilo-tokens" } },
  { titulo: "Abas", to: { name: "guia-estilo-abas" } },
  { titulo: "Botão", to: { name: "guia-estilo-botao" } },
  { titulo: "Inativa", inativo: true },
];

const API = [
  {
    figma: "Dispositivo desk / mobile",
    codigo: "(automático)",
    obs: "Troca em 768px: texto 14 → 20px, espaço entre abas 12 → 40px.",
  },
  {
    figma: "Estado selecionado",
    codigo: "(automático)",
    obs: 'A aba da página atual, com aria-current="page".',
  },
  {
    figma: "Estado ativo",
    codigo: "(padrão)",
    obs: "Aba com link para outra página.",
  },
  {
    figma: "Estado inativo",
    codigo: "inativo: true",
    obs: "No item. Aparece em Cinza_C e não é link.",
  },
  {
    figma: "camada Item",
    codigo: "titulo",
    obs: "Texto da aba. Obrigatório em cada item.",
  },
  {
    figma: "—",
    codigo: "to",
    obs: "Rota da aba. Obrigatório, exceto nas inativas.",
  },
  {
    figma: "—",
    codigo: 'aria-label="Texto"',
    obs: "Obrigatório: descreve a navegação para leitores de tela.",
  },
];

const TRECHO_ABAS = `<UiAbas
  aria-label="Seções do guia de estilo"
  :itens="[
    { titulo: 'Tokens', to: { name: 'guia-estilo-tokens' } },
    { titulo: 'Abas', to: { name: 'guia-estilo-abas' } },
    { titulo: 'Inativa', inativo: true },
  ]"
/>`;

const ESTADOS_ICONE = [
  {
    nome: "acao",
    icone: "cloud-download-fill",
    rotulo: "Baixar",
    selecionado: null,
    legenda: "Ação",
  },
  {
    nome: "desligado",
    icone: "pencil-square",
    rotulo: "Editar",
    selecionado: false,
    legenda: "Alternável desligado",
  },
  {
    nome: "ligado",
    icone: "info-circle",
    rotulo: "Informações",
    selecionado: true,
    legenda: "Alternável ligado",
  },
  {
    nome: "inativo",
    icone: "box",
    rotulo: "Ver em 3D",
    selecionado: false,
    inativo: true,
    legenda: "Inativo",
  },
];

const infoAberta = ref(true);
const editando = ref(false);
const baixadas = ref(0);

const TRECHO_ICONE = `<UiAbaIcone
  icone="info-circle"
  rotulo="Informações da coleção"
  :selecionado="infoAberta"
  @click="infoAberta = !infoAberta"
/>
<UiAbaIcone icone="cloud-download-fill" rotulo="Baixar coleção" @click="baixar" />`;

const API_ICONE = [
  {
    figma: "Selecionado=on / off",
    codigo: ':selecionado="aberto"',
    obs: "Alternável, com aria-pressed. Sem a prop, é uma ação.",
  },
  {
    figma: "Ativo=off",
    codigo: "inativo",
    obs: "Desativa, em Cinza_C, com o cursor de bloqueio (dec-27).",
  },
  {
    figma: "display=desktop / mobile",
    codigo: "—",
    obs: "36px nos dois, como nas telas (dec-37).",
  },
  {
    figma: "Destaque=on / off",
    codigo: "—",
    obs: "Só com destaque: o selecionado é Laranja_E.",
  },
  {
    figma: "ícone da instância",
    codigo: 'icone="info-circle"',
    obs: "Nome do UiIcone, inclusive da biblioteca própria.",
  },
  {
    figma: "—",
    codigo: 'rotulo="Informações da coleção"',
    obs: "Obrigatório: nome do botão e dica no hover.",
  },
];

const TRECHO_LAYOUT = `<!-- src/views/GuiaEstilo/GuiaEstiloLayout.vue -->
<div class="guia-estilo__abas">
  <UiAbas :itens="ITENS_MENU" aria-label="Seções do guia de estilo" />
</div>
<aside class="guia-estilo__menu">
  <UiMenuLateral :itens="ITENS_MENU" aria-label="Seções do guia de estilo" />
</aside>`;
</script>

<style scoped>
.guia-estilo-abas {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-xg);
}

.guia-estilo-abas__secao {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-m);
}

.guia-estilo-abas__secao h2,
.guia-estilo-abas__secao p,
.guia-estilo-abas__secao ul {
  margin: 0;
}

.guia-estilo-abas__secao h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
}

.guia-estilo-abas__estados {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espaco-g);
}

.guia-estilo-abas__estado {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--espaco-pp);
  margin: 0;
}

.guia-estilo-abas__estado figcaption,
.guia-estilo-abas__legenda {
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-abas__barra-icones {
  display: flex;
  gap: var(--aba-icone-gap);
}

.guia-estilo-abas__trecho {
  margin: 0;
  padding: var(--espaco-m);
  background-color: var(--Off_white);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-abas__api {
  font-size: var(--p-fs);
}
</style>
