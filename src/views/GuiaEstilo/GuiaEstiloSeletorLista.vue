<template>
  <div class="guia-estilo-seletor-lista">
    <section
      class="guia-estilo-seletor-lista__secao"
      data-cy="guia-estilo-seletor-lista"
    >
      <h2>UiSeletorLista</h2>
      <p>
        Componente <strong>Seletor_lista</strong> do LINA (nó 144:636), com o
        menu que ele abre: <strong>menu_opções</strong> e
        <strong>item_menu</strong> (nó 144:778, página Lista). Arquivo:
        <code>src/components/ui/UiSeletorLista.vue</code>.
      </p>
      <p>
        Escolhe uma opção numa lista suspensa, como o modo de visualização ou a
        ordem. A opção escolhida ganha o check. O teclado funciona como num
        menu: Enter ou seta para baixo abre, as setas percorrem os itens, e Esc
        fecha.
      </p>

      <div class="guia-estilo-seletor-lista__exemplos">
        <figure
          class="guia-estilo-seletor-lista__exemplo"
          data-cy="guia-estilo-seletor-lista-icone"
        >
          <UiSeletorLista
            v-model="modo"
            :opcoes="MODOS"
            :icone="iconeDoModo"
            aria-label="Modo de visualização"
          />
          <figcaption>
            Tipo ícone. v-model: <code>{{ modo }}</code>
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-seletor-lista__exemplo"
          data-cy="guia-estilo-seletor-lista-texto"
        >
          <UiSeletorLista
            v-model="ordem"
            :opcoes="ORDENS_COM_INATIVA"
            :texto="textoDaOrdem"
          />
          <figcaption>
            Tipo texto, com uma opção inativa. v-model: <code>{{ ordem }}</code>
          </figcaption>
        </figure>
      </div>
      <pre
        class="guia-estilo-seletor-lista__trecho"
      ><code>{{ TRECHO }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-seletor-lista__api">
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

    <section class="guia-estilo-seletor-lista__secao">
      <h2>
        Neutro, com menu escuro
        <GuiaEstiloSelo tipo="decidido" decisao="dec-22" />
      </h2>
      <p>
        Fechado, o botão tem fundo Off_white e conteúdo Cinza_E. Aberto, fica
        Cinza_E com conteúdo Branco, a mesma cor do menu, que parece sair dele.
        Cada item do menu tem o check (só no escolhido), um ícone opcional e o
        texto.
      </p>
      <p>
        O Figma também tem uma versão com destaque (laranja) e um menu claro.
        Nenhuma tela usa essas versões, e o botão aberto não combina com um menu
        de outra cor; por isso elas não são oferecidas. A lista aberta dos
        formulários se define na etapa Entrada de dado.
      </p>
    </section>

    <section class="guia-estilo-seletor-lista__secao">
      <h2>Medidas</h2>
      <ul>
        <li>
          Altura de 38px no desktop e 48px no mobile, como o botão.
          <GuiaEstiloSelo tipo="decidido" decisao="dec-16" />
        </li>
        <li>Cantos de 6px, sem borda, 8px de cada lado.</li>
        <li>Tipo ícone: ícone de 24px e chevron de 11px, a 8px.</li>
        <li>
          Tipo texto: chevron e texto de 14px (botão/unico), a 10px, nos dois
          estados.
          <GuiaEstiloSelo tipo="decidido" decisao="dec-14" />
        </li>
        <li>
          Menu: cantos de 6px, 10px em cima e embaixo, 20px dos lados, 14px
          entre itens, sombra Sombra_P. Item: check de 14px, ícone de 18px e
          texto de 14px (parágrafo), a 10px.
          <GuiaEstiloSelo tipo="decidido" decisao="dec-21" />
        </li>
      </ul>
    </section>

    <section class="guia-estilo-seletor-lista__secao">
      <h2>Hover <GuiaEstiloSelo tipo="decidido" decisao="dec-20" /></h2>
      <p>
        Fechado, o fundo Off_white recebe 8% de Cinza_E. Aberto, o botão fica
        Cinza_E mesmo com o mouse sobre ele. No menu, o item fica com fundo
        Preto.
      </p>
    </section>

    <section class="guia-estilo-seletor-lista__secao">
      <h2>Inativo <GuiaEstiloSelo tipo="decidido" decisao="dec-19" /></h2>
      <p>
        O botão fica com opacidade de 0,4, como o botão do Design System. A
        opção inativa do menu fica em Cinza_C e é pulada pelas setas (veja o
        exemplo de tipo texto, no alto).
      </p>
      <p>
        Nos dois, o cursor vira o de bloqueio.
        <GuiaEstiloSelo tipo="decidido" decisao="dec-27" />
      </p>
      <figure
        class="guia-estilo-seletor-lista__exemplo"
        data-cy="guia-estilo-seletor-lista-inativo"
      >
        <UiSeletorLista
          v-model="ordem"
          :opcoes="ORDENS"
          :texto="textoDaOrdem"
          disabled
        />
        <figcaption><code>disabled</code></figcaption>
      </figure>
    </section>

    <section class="guia-estilo-seletor-lista__secao">
      <h2>Foco <GuiaEstiloSelo tipo="decidido" decisao="dec-21" /></h2>
      <p>
        O botão segue o
        <RouterLink :to="{ name: 'guia-estilo-tokens' }"
          >padrão de foco</RouterLink
        >
        do Design System. Nos itens, o contorno fica por dentro, em Laranja_M,
        porque o Laranja_E quase não aparece sobre o Cinza_E do menu. Ao
        escolher, o foco volta ao botão.
      </p>
    </section>

    <section class="guia-estilo-seletor-lista__secao">
      <h2>Ainda não existe</h2>
      <ul>
        <li>
          A versão de 32px das barras flutuantes do Acervo, de Coleções e da
          Rede, que aguarda a definição de um tamanho compacto.
        </li>
        <li>
          A lista aberta dos formulários, que entra na etapa Entrada de dado.
          Dentro da caixa de texto, o seletor de lista já existe como rótulo
          (prop <code>campo</code>); veja a
          <RouterLink :to="{ name: 'guia-estilo-caixa-texto' }"
            >caixa de texto</RouterLink
          >.
        </li>
        <li>Menu de ações, com itens que fazem algo em vez de escolher.</li>
        <li>
          As listas suspensas atuais do site (dropdown-toggle) ainda não usam
          este componente; a troca vem depois.
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import GuiaEstiloSelo from "@/components/guiaEstilo/GuiaEstiloSelo.vue";
import UiSeletorLista from "@/components/ui/UiSeletorLista.vue";

defineOptions({ name: "GuiaEstiloSeletorLista" });

const MODOS = [
  { valor: "mosaico", texto: "Mosaico", icone: "grid-1x2" },
  { valor: "grade", texto: "Grade", icone: "grid-3x3-gap" },
  { valor: "mapa", texto: "Mapa", icone: "map" },
];

const ORDENS = [
  { valor: "recentes", texto: "Mais recentes" },
  { valor: "antigas", texto: "Mais antigas" },
  { valor: "titulo", texto: "Título (A–Z)" },
];

const ORDENS_COM_INATIVA = [
  ...ORDENS,
  { valor: "relevancia", texto: "Relevância", inativo: true },
];

const modo = ref("mosaico");
const ordem = ref("recentes");

const iconeDoModo = computed(
  () => MODOS.find((m) => m.valor === modo.value)?.icone,
);
const textoDaOrdem = computed(
  () => ORDENS.find((o) => o.valor === ordem.value)?.texto,
);

const TRECHO = `<UiSeletorLista
  v-model="modo"
  :opcoes="[
    { valor: 'mosaico', texto: 'Mosaico', icone: 'grid-1x2' },
    { valor: 'mapa', texto: 'Mapa', icone: 'map' },
  ]"
  :icone="modo === 'mapa' ? 'map' : 'grid-1x2'"
  aria-label="Modo de visualização"
/>

<UiSeletorLista v-model="ordem" :opcoes="ordens" :texto="textoDaOrdem" />`;

const API = [
  {
    figma: "item_menu (itens do menu)",
    codigo: ':opcoes="[{ valor, texto, icone?, inativo? }]"',
    obs: "Obrigatório. icone é o nome do Bootstrap Icon, sem bi-.",
  },
  {
    figma: "item_menu Selecionado",
    codigo: 'v-model="variavel"',
    obs: "O valor da opção escolhida, que ganha o check.",
  },
  {
    figma: "Tipo ícone",
    codigo: 'icone="nome"',
    obs: "Exige aria-label. Para mostrar a opção escolhida, passe o ícone dela.",
  },
  {
    figma: "Tipo texto",
    codigo: 'texto="Rótulo"',
    obs: "Com texto, o ícone não aparece.",
  },
  {
    figma: "menu aberto / fechado",
    codigo: "(automático)",
    obs: "O dropdown do Bootstrap abre e fecha o menu.",
  },
  {
    figma: "Destaque on; Dark_mode off",
    codigo: "—",
    obs: "Não oferecidos: botão sempre neutro e menu sempre escuro (dec-22).",
  },
  {
    figma: "caixa_texto Rótulo + Seletor_lista",
    codigo: "campo",
    obs: "Dentro da caixa de texto: Cinza_M, texto Branco, na altura da caixa. Use pela UiCaixaTexto (opcoesRotulo).",
  },
  {
    figma: "—",
    codigo: "disabled",
    obs: "Vai para o botão, como aria-label e id. class e style ficam na raiz.",
  },
];
</script>

<style scoped>
.guia-estilo-seletor-lista {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-xg);
}

.guia-estilo-seletor-lista__secao {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-m);
}

.guia-estilo-seletor-lista__secao h2,
.guia-estilo-seletor-lista__secao p,
.guia-estilo-seletor-lista__secao ul {
  margin: 0;
}

.guia-estilo-seletor-lista__secao h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
}

.guia-estilo-seletor-lista__exemplos {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espaco-gg);
}

.guia-estilo-seletor-lista__exemplo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--espaco-pp);
  margin: 0;
}

.guia-estilo-seletor-lista__exemplo figcaption {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-ppp);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-seletor-lista__trecho {
  margin: 0;
  padding: var(--espaco-m);
  background-color: var(--Off_white);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-seletor-lista__api {
  font-size: var(--p-fs);
}
</style>
