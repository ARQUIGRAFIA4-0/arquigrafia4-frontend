<template>
  <div class="guia-estilo-caixa-texto">
    <section
      class="guia-estilo-caixa-texto__secao"
      data-cy="guia-estilo-caixa-texto"
    >
      <h2>UiCaixaTexto</h2>
      <p>
        Componente <strong>caixa_texto</strong> do LINA (nó 179:1854, página
        Entrada de dado). Arquivo:
        <code>src/components/ui/UiCaixaTexto.vue</code>.
      </p>
      <p>
        É a caixa onde se digita. Sozinha, precisa de um nome acessível
        (aria-label ou um label ligado ao id). Num formulário, fica dentro da
        entrada de dado, que dá o título, a ajuda e o texto de apoio.
      </p>

      <div class="guia-estilo-caixa-texto__exemplos">
        <figure
          class="guia-estilo-caixa-texto__exemplo"
          data-cy="guia-estilo-caixa-texto-curto"
        >
          <UiCaixaTexto
            v-model="nome"
            aria-label="Nome"
            placeholder="Digite o nome"
          />
          <figcaption>
            Texto curto. v-model: <code>{{ nome || "(vazio)" }}</code>
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-caixa-texto__exemplo"
          data-cy="guia-estilo-caixa-texto-acao"
        >
          <UiCaixaTexto
            v-model="termo"
            aria-label="Tema de interesse"
            placeholder="Digite um tema"
            icone-acao="plus-square-fill"
            texto-acao="Adicionar tema"
            :acao-inativa="!termo.trim()"
            @acao="adicionarTermo"
          />
          <figcaption>
            Com ícone de ação. Adicionados:
            <code>{{ termos.join(", ") || "(nenhum)" }}</code>
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-caixa-texto__exemplo guia-estilo-caixa-texto__exemplo--largo"
          data-cy="guia-estilo-caixa-texto-longo"
        >
          <UiCaixaTexto
            v-model="biografia"
            multilinha
            aria-label="Mini biografia"
            placeholder="Conte um pouco sobre você"
          />
          <figcaption>
            <span>
              <code>multilinha</code> (txt longo). O contador de caracteres fica
              no texto de apoio da
              <RouterLink :to="{ name: 'guia-estilo-entrada-dado' }"
                >entrada de dado</RouterLink
              >.
            </span>
          </figcaption>
        </figure>
      </div>
      <pre
        class="guia-estilo-caixa-texto__trecho"
      ><code>{{ TRECHO }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-caixa-texto__api">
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

    <section class="guia-estilo-caixa-texto__secao">
      <h2>Rótulo</h2>
      <p>
        O rótulo fica à esquerda, dentro da borda, em Cinza_M com texto Branco.
        Pode ser fixo, como o nome de uma rede já escolhida, ou trazer uma
        lista, como o tipo de título de uma obra. Com lista, é o
        <RouterLink :to="{ name: 'guia-estilo-seletor-lista' }"
          >seletor de lista</RouterLink
        >: aberto, fica Cinza_E e abre o menu escuro.
      </p>
      <div class="guia-estilo-caixa-texto__exemplos">
        <figure
          class="guia-estilo-caixa-texto__exemplo"
          data-cy="guia-estilo-caixa-texto-rotulo-fixo"
        >
          <UiCaixaTexto
            v-model="linkedin"
            rotulo="Linkedin"
            aria-label="Endereço do perfil"
            placeholder="www.linkedin.com/seu-perfil"
          />
          <figcaption>Rótulo fixo: <code>rotulo="Linkedin"</code></figcaption>
        </figure>
        <figure
          class="guia-estilo-caixa-texto__exemplo"
          data-cy="guia-estilo-caixa-texto-rotulo-lista"
        >
          <UiCaixaTexto
            v-model="titulo"
            v-model:rotulo="tipoTitulo"
            :opcoes-rotulo="TIPOS_TITULO"
            aria-label="Título da obra"
            placeholder="Título"
          />
          <figcaption>
            Rótulo com lista. v-model:rotulo: <code>{{ tipoTitulo }}</code>
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-caixa-texto__exemplo"
          data-cy="guia-estilo-caixa-texto-rotulo-acao"
        >
          <UiCaixaTexto
            v-model="enderecoRede"
            v-model:rotulo="rede"
            :opcoes-rotulo="REDES"
            aria-label="Endereço do perfil na rede"
            placeholder="Endereço do perfil"
            icone-acao="plus-square-fill"
            texto-acao="Adicionar rede"
            :acao-inativa="!rede || !enderecoRede.trim()"
            @acao="adicionarRede"
          />
          <figcaption>
            Com lista e ícone de ação, como em "Suas redes". O ícone fica
            inativo até haver rede e endereço. Adicionadas:
            <code>{{ redes.join(", ") || "(nenhuma)" }}</code>
          </figcaption>
        </figure>
      </div>
    </section>

    <section
      class="guia-estilo-caixa-texto__secao"
      data-cy="guia-estilo-caixa-opcoes"
    >
      <h2>UiCaixaOpcoes</h2>
      <p>
        A caixa com chevron das telas ("Selecione"), para escolher uma opção de
        uma lista fixa. Arquivo:
        <code>src/components/ui/UiCaixaOpcoes.vue</code>.
      </p>
      <p>
        Abre com clique, Enter, espaço ou seta para baixo. As setas, Home e End
        andam pelas opções, uma letra pula para a opção que começa com ela,
        Enter escolhe e Esc fecha. O foco fica sempre na caixa.
      </p>
      <div class="guia-estilo-caixa-texto__exemplos">
        <figure
          class="guia-estilo-caixa-texto__exemplo"
          data-cy="guia-estilo-caixa-opcoes-entrada"
        >
          <UiEntradaDado
            titulo="Tipo de denúncia"
            ajuda="Escolha o motivo da denúncia."
            apoio="Preenchimento obrigatório."
          >
            <UiCaixaOpcoes v-model="denuncia" :opcoes="DENUNCIAS" />
          </UiEntradaDado>
          <figcaption>
            Dentro da entrada de dado. v-model:
            <code>{{ denuncia ?? "(nada)" }}</code>
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-caixa-texto__exemplo"
          data-cy="guia-estilo-caixa-opcoes-sozinha"
        >
          <UiCaixaOpcoes
            v-model="escolaridade"
            :opcoes="ESCOLARIDADES"
            placeholder="Nível"
            aria-label="Escolaridade"
          />
          <figcaption>
            Sozinha, com uma opção inativa. v-model:
            <code>{{ escolaridade ?? "(nada)" }}</code>
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-caixa-texto__exemplo"
          data-cy="guia-estilo-caixa-opcoes-inativa"
        >
          <UiCaixaOpcoes
            v-model="escolaridade"
            :opcoes="ESCOLARIDADES"
            placeholder="Nível"
            aria-label="Escolaridade inativa"
            disabled
          />
          <figcaption>
            <span>
              <code>disabled</code>
              <GuiaEstiloSelo tipo="decidido" decisao="dec-25" />
              <GuiaEstiloSelo tipo="decidido" decisao="dec-27" />
            </span>
          </figcaption>
        </figure>
      </div>
      <pre
        class="guia-estilo-caixa-texto__trecho"
      ><code>{{ TRECHO_OPCOES }}</code></pre>
      <div class="table-responsive">
        <table class="table guia-estilo-caixa-texto__api">
          <thead>
            <tr>
              <th scope="col">Figma</th>
              <th scope="col">Código</th>
              <th scope="col">Observação</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="linha in API_OPCOES" :key="linha.codigo">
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
      class="guia-estilo-caixa-texto__secao"
      data-cy="guia-estilo-caixa-sugestoes"
    >
      <h2>UiCaixaSugestoes</h2>
      <p>
        O auto-complete da caixa_texto: sugestões enquanto se digita, em grupos
        com subtítulo, e a ação de adicionar o termo digitado. Arquivo:
        <code>src/components/ui/UiCaixaSugestoes.vue</code>.
      </p>
      <p>
        Quem usa filtra as sugestões (na API ou na tela) e decide o que fazer
        com a escolha. As setas andam pela lista, Enter escolhe e Esc fecha; o
        foco fica no campo.
      </p>
      <div class="guia-estilo-caixa-texto__exemplos">
        <figure
          class="guia-estilo-caixa-texto__exemplo"
          data-cy="guia-estilo-caixa-sugestoes-exemplo"
        >
          <UiEntradaDado
            titulo="Temas de interesse"
            ajuda="Digite um tema e escolha uma sugestão ou adicione o termo."
          >
            <UiCaixaSugestoes
              v-model="busca"
              :sugestoes="sugestoesFiltradas"
              texto-adicionar="Adicionar termo"
              placeholder="Digite um tema"
              @escolher="escolherTema($event.texto)"
              @adicionar="escolherTema"
            />
          </UiEntradaDado>
          <figcaption>
            Escolhidos: <code>{{ temas.join(", ") || "(nenhum)" }}</code>
          </figcaption>
        </figure>
      </div>
      <pre
        class="guia-estilo-caixa-texto__trecho"
      ><code>{{ TRECHO_SUGESTOES }}</code></pre>
      <div class="table-responsive">
        <table class="table guia-estilo-caixa-texto__api">
          <thead>
            <tr>
              <th scope="col">Figma</th>
              <th scope="col">Código</th>
              <th scope="col">Observação</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="linha in API_SUGESTOES" :key="linha.codigo">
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

    <section class="guia-estilo-caixa-texto__secao">
      <h2>Lista aberta <GuiaEstiloSelo tipo="decidido" decisao="dec-23" /></h2>
      <p>
        A caixa de opções e a caixa com sugestões abrem a lista do próprio
        campo, como no auto-complete do Figma: a caixa cresce para baixo, por
        cima do que vem depois, e uma linha Cinza_M separa o campo das opções. O
        rótulo com lista é um seletor de lista e abre o menu escuro dele.
      </p>
      <p>
        Opções de 12px em Cinza_M, com 24px de altura no mínimo. O mouse e as
        setas destacam a mesma opção, com fundo Laranja_C e texto Cinza_E. Até
        320px de altura; depois, a lista rola.
        <GuiaEstiloSelo tipo="decidido" decisao="dec-24" />
      </p>
    </section>

    <section class="guia-estilo-caixa-texto__secao">
      <h2>Estados</h2>
      <p>
        O estado muda a cor da borda. A mensagem que explica o erro ou a
        validação fica no texto de apoio da entrada de dado.
      </p>
      <div class="guia-estilo-caixa-texto__exemplos">
        <figure
          class="guia-estilo-caixa-texto__exemplo"
          data-cy="guia-estilo-caixa-texto-erro"
        >
          <UiCaixaTexto
            v-model="emailErro"
            estado="erro"
            aria-label="E-mail com erro"
          />
          <figcaption><code>estado="erro"</code>: borda Negativo_E</figcaption>
        </figure>
        <figure
          class="guia-estilo-caixa-texto__exemplo"
          data-cy="guia-estilo-caixa-texto-validado"
        >
          <UiCaixaTexto
            v-model="emailValidado"
            estado="validado"
            aria-label="E-mail validado"
          />
          <figcaption>
            <span>
              <code>estado="validado"</code>: borda Positivo_M
              <GuiaEstiloSelo tipo="decidido" decisao="dec-13" />
            </span>
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-caixa-texto__exemplo"
          data-cy="guia-estilo-caixa-texto-inativo"
        >
          <UiCaixaTexto
            v-model="textoInativo"
            icone-acao="plus-square-fill"
            texto-acao="Adicionar"
            aria-label="Campo inativo"
            disabled
          />
          <figcaption>
            <span>
              <code>disabled</code>: borda, texto e ícone em Cinza_C, com o
              cursor de bloqueio
              <GuiaEstiloSelo tipo="decidido" decisao="dec-25" />
              <GuiaEstiloSelo tipo="decidido" decisao="dec-27" />
            </span>
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="guia-estilo-caixa-texto__secao">
      <h2>Medidas</h2>
      <ul>
        <li>
          Uma linha: 38px no desktop e 48px no celular, a altura dos botões.
          <GuiaEstiloSelo tipo="decidido" decisao="dec-12" />
        </li>
        <li>Várias linhas: 120px no mínimo; cresce quando arrastada.</li>
        <li>
          Borda de 0,75px em Preto, cantos de 5px, fundo Off_white. Dos lados,
          10px no desktop e 8px no celular.
        </li>
        <li>
          Texto digitado de 14px no desktop e 12px no celular (EntradaDado), em
          Cinza_M, como nas telas. Placeholder em itálico, com a variação 9pt da
          DM Sans.
        </li>
        <li>Ícone de ação de 20px em Cinza_E, a 18px do texto.</li>
        <li>
          Rótulo: 8px de cada lado e texto de 14px (botão/unico), separado do
          texto digitado pelo mesmo espaço da borda.
        </li>
      </ul>
    </section>

    <section class="guia-estilo-caixa-texto__secao">
      <h2>Foco <GuiaEstiloSelo tipo="decidido" decisao="dec-02" /></h2>
      <p>
        O contorno Laranja_E do
        <RouterLink :to="{ name: 'guia-estilo-tokens' }"
          >padrão de foco</RouterLink
        >
        envolve a caixa inteira, por fora da borda. Assim ele não se confunde
        com o erro e o validado, que mudam a cor da própria borda. O Destaque do
        Figma (borda Azul_E) não é usado como foco.
      </p>
    </section>

    <section class="guia-estilo-caixa-texto__secao">
      <h2>Hover <GuiaEstiloSelo tipo="decidido" decisao="dec-25" /></h2>
      <p>
        A caixa não muda: o cursor de texto já mostra que ela recebe digitação.
        O ícone de ação fica Laranja_E, como o hover dos itens pequenos.
        Enquanto não há o que adicionar, ele fica inativo, em Cinza_C (prop
        <code>acao-inativa</code>).
      </p>
      <p>
        O rótulo com lista recebe 8% de Branco sobre o Cinza_M, a regra do
        seletor de lista fechado.
        <GuiaEstiloSelo tipo="decidido" decisao="dec-20" />
      </p>
    </section>

    <section class="guia-estilo-caixa-texto__secao">
      <h2>Ainda não existe</h2>
      <ul>
        <li>
          Os estados de carregando e de nenhuma sugestão, que o Figma não
          desenha.
        </li>
        <li>Escolha de mais de uma opção na caixa de opções.</li>
        <li>
          Os campos atuais do site (UiInput e .form-control) ainda não usam este
          componente; a troca vem depois.
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import GuiaEstiloSelo from "@/components/guiaEstilo/GuiaEstiloSelo.vue";
import UiCaixaOpcoes from "@/components/ui/UiCaixaOpcoes.vue";
import UiCaixaSugestoes from "@/components/ui/UiCaixaSugestoes.vue";
import UiCaixaTexto from "@/components/ui/UiCaixaTexto.vue";
import UiEntradaDado from "@/components/ui/UiEntradaDado.vue";

defineOptions({ name: "GuiaEstiloCaixaTexto" });

const nome = ref("");
const biografia = ref("");
const termo = ref("");
const termos = ref([]);
const emailErro = ref("e-mail@");
const emailValidado = ref("email@exemplo.org");
const textoInativo = ref("Texto que não pode ser mudado");

const TIPOS_TITULO = [
  { valor: "principal", texto: "Principal" },
  { valor: "alternativo", texto: "Alternativo" },
  { valor: "outro", texto: "Outro" },
];

const REDES = [
  { valor: "linkedin", texto: "Linkedin" },
  { valor: "instagram", texto: "Instagram" },
  { valor: "orcid", texto: "Orcid" },
  { valor: "lattes", texto: "Lattes" },
];

const DENUNCIAS = [
  { valor: "direitos", texto: "Violação de direitos autorais" },
  { valor: "ofensivo", texto: "Conteúdo ofensivo" },
  { valor: "incorreto", texto: "Informação incorreta" },
  { valor: "outro", texto: "Outro motivo" },
];

const ESCOLARIDADES = [
  { valor: "fundamental", texto: "Ensino fundamental" },
  { valor: "medio", texto: "Ensino médio" },
  { valor: "superior", texto: "Ensino superior" },
  { valor: "pos", texto: "Pós-graduação" },
  { valor: "outro", texto: "Prefiro não informar", inativo: true },
];

const TEMAS = [
  { valor: "concreto", texto: "Concreto", grupo: "Materiais" },
  { valor: "conifera", texto: "Conífera", grupo: "Materiais" },
  { valor: "madeira", texto: "Madeira", grupo: "Materiais" },
  {
    valor: "habitacional",
    texto: "Conjunto habitacional",
    grupo: "Tipologias",
  },
  { valor: "residencial", texto: "Conjunto residencial", grupo: "Tipologias" },
  { valor: "museu", texto: "Museu", grupo: "Tipologias" },
];

const semAcento = (texto) =>
  texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

const busca = ref("");
const temas = ref([]);

const sugestoesFiltradas = computed(() => {
  const termo = semAcento(busca.value.trim());
  if (!termo) return [];
  return TEMAS.filter(
    (tema) =>
      semAcento(tema.texto).includes(termo) &&
      !temas.value.includes(tema.texto),
  );
});

const escolherTema = (texto) => {
  if (!temas.value.includes(texto)) temas.value.push(texto);
  busca.value = "";
};

const denuncia = ref(null);
const escolaridade = ref(null);
const linkedin = ref("");
const titulo = ref("");
const tipoTitulo = ref("principal");
const enderecoRede = ref("");
const rede = ref(null);
const redes = ref([]);

const adicionarRede = () => {
  const nomeRede = REDES.find((r) => r.valor === rede.value)?.texto;
  redes.value.push(`${nomeRede}: ${enderecoRede.value.trim()}`);
  rede.value = null;
  enderecoRede.value = "";
};

const adicionarTermo = () => {
  const texto = termo.value.trim();
  if (texto) termos.value.push(texto);
  termo.value = "";
};

const TRECHO = `<UiCaixaTexto v-model="nome" aria-label="Nome" placeholder="Digite o nome" />

<UiCaixaTexto
  v-model="termo"
  aria-label="Tema de interesse"
  icone-acao="plus-square-fill"
  texto-acao="Adicionar tema"
  @acao="adicionar"
/>

<UiCaixaTexto v-model="bio" multilinha aria-label="Mini biografia" />

<UiCaixaTexto v-model="url" rotulo="Linkedin" aria-label="Endereço do perfil" />

<UiCaixaTexto
  v-model="titulo"
  v-model:rotulo="tipo"
  :opcoes-rotulo="[
    { valor: 'principal', texto: 'Principal' },
    { valor: 'alternativo', texto: 'Alternativo' },
  ]"
  aria-label="Título da obra"
/>`;

const TRECHO_OPCOES = `<UiEntradaDado titulo="Tipo de denúncia" apoio="Preenchimento obrigatório.">
  <UiCaixaOpcoes
    v-model="tipo"
    :opcoes="[
      { valor: 'direitos', texto: 'Violação de direitos autorais' },
      { valor: 'ofensivo', texto: 'Conteúdo ofensivo' },
    ]"
  />
</UiEntradaDado>`;

const TRECHO_SUGESTOES = `<UiEntradaDado titulo="Temas de interesse">
  <UiCaixaSugestoes
    v-model="busca"
    :sugestoes="sugestoesFiltradas"
    texto-adicionar="Adicionar termo"
    @escolher="(sugestao) => adicionar(sugestao.texto)"
    @adicionar="(texto) => adicionar(texto)"
  />
</UiEntradaDado>`;

const API_SUGESTOES = [
  {
    figma: "auto-complete=on (texto digitado)",
    codigo: 'v-model="busca"',
    obs: "O texto do campo. A lista abre com o foco e fecha com Esc ou depois de uma escolha.",
  },
  {
    figma: "Sugestão; Subitem",
    codigo: ':sugestoes="[{ valor, texto, grupo? }]"',
    obs: "Já filtradas. Sugestões seguidas com o mesmo grupo ficam sob um subtítulo.",
  },
  {
    figma: "adição=on (+ Adicionar termo)",
    codigo: 'texto-adicionar="Adicionar termo"',
    obs: "Mostra a ação no fim da lista, com o texto digitado em negrito.",
  },
  {
    figma: "seleção=on (item em destaque)",
    codigo: "@escolher / @adicionar",
    obs: "escolher recebe a sugestão; adicionar recebe o texto digitado.",
  },
  {
    figma: "—",
    codigo: "placeholder, disabled, id…",
    obs: "Vão para o input. Fora de uma entrada de dado, aria-label é obrigatório.",
  },
];

const API_OPCOES = [
  {
    figma: "caixa_texto com chevron-down",
    codigo: ':opcoes="[{ valor, texto, inativo? }]"',
    obs: "Obrigatório. A opção inativa aparece em Cinza_C e é pulada pelas setas.",
  },
  {
    figma: "(opção escolhida)",
    codigo: 'v-model="variavel"',
    obs: "O valor da opção; null mostra o placeholder.",
  },
  {
    figma: '"Selecione"',
    codigo: 'placeholder="Texto"',
    obs: 'Padrão: "Selecione".',
  },
  {
    figma: "Estado (entrada_dado)",
    codigo: 'estado="ativo | erro | validado"',
    obs: "Dentro de uma entrada de dado, vem dela, com o nome e a descrição.",
  },
  {
    figma: "—",
    codigo: "disabled, aria-label, id…",
    obs: "Vão para o botão. Fora de uma entrada de dado, aria-label é obrigatório.",
  },
];

const API = [
  {
    figma: "Dimensão=txt curto / txt longo",
    codigo: "multilinha",
    obs: "Sem a prop, input; com ela, textarea de 120px no mínimo.",
  },
  {
    figma: "(texto digitado)",
    codigo: 'v-model="variavel"',
    obs: "Texto ou número.",
  },
  {
    figma: "Rótulo=on, Seletor_lista=off",
    codigo: 'rotulo="Texto"',
    obs: "Rótulo fixo. Entra na descrição do campo (aria-describedby).",
  },
  {
    figma: "Rótulo=on, Seletor_lista=on",
    codigo: ':opcoes-rotulo="[{ valor, texto }]" v-model:rotulo',
    obs: 'Seletor de lista com menu escuro. Sem valor, mostra "Selecione". Só em uma linha.',
  },
  {
    figma: "ícone direita",
    codigo: 'icone-acao="nome" texto-acao="Rótulo"',
    obs: "Botão dentro da caixa, que dispara o evento acao. textoAcao é o nome acessível.",
  },
  {
    figma: "—",
    codigo: 'contador maxlength="500"',
    obs: "Dentro de uma entrada de dado, mostra a contagem no texto de apoio (dec-26).",
  },
  {
    figma: "—",
    codigo: "acao-inativa",
    obs: "Desativa só o ícone de ação, enquanto não há o que adicionar (dec-25).",
  },
  {
    figma: "Estado (entrada_dado)",
    codigo: 'estado="ativo | erro | validado"',
    obs: "Muda a cor da borda. No erro, o campo ganha aria-invalid.",
  },
  {
    figma: "Destaque",
    codigo: "—",
    obs: "Não oferecido: o foco segue o padrão do Design System (dec-25).",
  },
  {
    figma: "—",
    codigo: "disabled, placeholder, type, id…",
    obs: "Vão para o input ou o textarea. class e style ficam na caixa.",
  },
];
</script>

<style scoped>
.guia-estilo-caixa-texto {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-xg);
}

.guia-estilo-caixa-texto__secao {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-m);
}

.guia-estilo-caixa-texto__secao h2,
.guia-estilo-caixa-texto__secao p,
.guia-estilo-caixa-texto__secao ul {
  margin: 0;
}

.guia-estilo-caixa-texto__secao h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
}

.guia-estilo-caixa-texto__exemplos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: var(--espaco-gg);
}

.guia-estilo-caixa-texto__exemplo {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--espaco-pp);
  min-width: 0;
  margin: 0;
}

.guia-estilo-caixa-texto__exemplo--largo {
  grid-column: 1 / -1;
}

.guia-estilo-caixa-texto__exemplo figcaption {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-ppp);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-caixa-texto__trecho {
  margin: 0;
  padding: var(--espaco-m);
  background-color: var(--Off_white);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-caixa-texto__api {
  font-size: var(--p-fs);
}
</style>
