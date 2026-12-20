<template>
  <div class="guia-estilo-icones">
    <section class="guia-estilo-icones__secao" data-cy="guia-estilo-icones">
      <h2>UiIcone</h2>
      <p>
        Página <strong>Ícones</strong> do LINA: a biblioteca padrão (Bootstrap
        Icons) e a biblioteca própria do Arquigrafia. Arquivos:
        <code>src/components/ui/UiIcone.vue</code> e
        <code>src/components/ui/iconesArquigrafia.js</code>.
      </p>
      <p>
        O mesmo componente desenha os dois tipos: o nome de um Bootstrap Icon
        usa a fonte; o nome de um ícone próprio usa o SVG exportado do Figma.
      </p>

      <div
        class="guia-estilo-icones__linha"
        data-cy="guia-estilo-icones-tamanhos"
      >
        <figure
          v-for="tamanho in TAMANHOS"
          :key="tamanho"
          class="guia-estilo-icones__exemplo"
        >
          <UiIcone nome="download" :tamanho="tamanho" />
          <figcaption>{{ tamanho }}px</figcaption>
        </figure>
        <figure class="guia-estilo-icones__exemplo">
          <UiIcone nome="logo-orcid" :tamanho="24" />
          <figcaption>próprio, 24px</figcaption>
        </figure>
      </div>

      <pre class="guia-estilo-icones__trecho"><code>{{ TRECHO }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-icones__api">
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
      class="guia-estilo-icones__secao"
      data-cy="guia-estilo-icones-cores"
    >
      <h2>
        Cor e tamanho
        <GuiaEstiloSelo tipo="decidido" decisao="dec-34" />
      </h2>
      <p>
        O ícone usa a cor do texto em volta (<code>currentColor</code>); quem o
        usa decide a cor. A biblioteca do Figma é toda Cinza_M, mas as telas
        variam conforme o fundo e a função:
      </p>
      <ul class="guia-estilo-icones__cores">
        <li
          v-for="cor in CORES"
          :key="cor.token"
          class="guia-estilo-icones__cor"
          :class="{ 'guia-estilo-icones__cor--escuro': cor.escuro }"
          :data-cy="`guia-estilo-icones-cor-${cor.token}`"
          :style="{ color: `var(--${cor.token})` }"
        >
          <UiIcone nome="share-fill" />
          <span class="guia-estilo-icones__cor-texto">
            <strong>{{ cor.token }}</strong>
            {{ cor.uso }}
          </span>
        </li>
      </ul>
      <p>
        Não há escala de tamanhos: as telas usam de 10 a 40px (20 é o mais
        comum). Cada componente declara o seu num token, e o padrão do
        <code>UiIcone</code> é 24px, o da biblioteca.
      </p>
    </section>

    <section class="guia-estilo-icones__secao">
      <h2>Bootstrap Icons</h2>
      <p>
        Os 1.126 ícones da biblioteca padrão são os do
        <a
          href="https://icons.getbootstrap.com/"
          target="_blank"
          rel="noopener noreferrer"
          >Bootstrap Icons</a
        >. Use o nome sem o prefixo <code>bi-</code>. O <code>.bi</code> global
        do site tem 20px; por isso o tamanho vai no próprio ícone, nunca numa
        regra solta.
      </p>
      <p>Os logos de redes sociais do Figma também são do Bootstrap Icons:</p>
      <div class="guia-estilo-icones__linha">
        <figure
          v-for="nome in LOGOS_BOOTSTRAP"
          :key="nome"
          class="guia-estilo-icones__exemplo"
        >
          <UiIcone :nome="nome" />
          <figcaption>
            <code>{{ nome }}</code>
          </figcaption>
        </figure>
      </div>
    </section>

    <section
      class="guia-estilo-icones__secao"
      data-cy="guia-estilo-icones-proprios"
    >
      <h2>Biblioteca própria</h2>
      <p>
        Ícones e logos do quadro Biblioteca_ícones_arquigrafia, em
        <code>currentColor</code>; só o Google mantém as cores da marca.
      </p>
      <ul class="guia-estilo-icones__grade" role="list">
        <li
          v-for="icone in PROPRIOS"
          :key="icone.nome"
          class="guia-estilo-icones__exemplo"
          :data-cy="`guia-estilo-icone-${icone.nome}`"
        >
          <UiIcone :nome="icone.nome" :tamanho="icone.tamanho || 24" />
          <code>{{ icone.nome }}</code>
          <span class="guia-estilo-icones__figma">{{ icone.figma }}</span>
        </li>
      </ul>
    </section>

    <section
      class="guia-estilo-icones__secao"
      data-cy="guia-estilo-icones-marca"
    >
      <h2>Filtro ativo</h2>
      <p>
        As versões "ativas" do Figma (<code>search_active</code>,
        <code>calendar2-week_active</code>, <code>sliders-active</code>) são o
        ícone com uma bolinha Laranja_M e anel Off_white no canto. No código, é
        a prop <code>marca</code>, que serve para qualquer ícone. A bolinha não
        tem texto: o nome do botão deve dizer que o filtro está ativo.
      </p>
      <div class="guia-estilo-icones__linha">
        <figure
          v-for="nome in COM_MARCA"
          :key="nome"
          class="guia-estilo-icones__exemplo"
          :data-cy="`guia-estilo-icones-marca-${nome}`"
        >
          <UiIcone :nome="nome" marca />
          <figcaption>
            <code>{{ nome }}</code>
          </figcaption>
        </figure>
      </div>
    </section>

    <section
      class="guia-estilo-icones__secao"
      data-cy="guia-estilo-icones-ordenacao"
    >
      <h2>Ordenação</h2>
      <p>
        O <code>ordenacao-tempo</code> do Figma: um calendário com a seta da
        ordem, 38×24px. Aparece na Rede e na edição de dados, no celular.
      </p>
      <div class="guia-estilo-icones__linha">
        <figure
          v-for="nome in ORDENACAO"
          :key="nome"
          class="guia-estilo-icones__exemplo"
        >
          <UiIcone :nome="nome" />
          <figcaption>
            <code>{{ nome }}</code>
          </figcaption>
        </figure>
      </div>
    </section>

    <section
      class="guia-estilo-icones__secao"
      data-cy="guia-estilo-icones-rotulo"
    >
      <h2>Ícone com significado</h2>
      <p>
        Quase sempre o ícone acompanha um texto ou fica dentro de um botão com
        nome, e é decorativo (<code>aria-hidden</code>). Quando ele sozinho diz
        algo, <code>rotulo</code> o torna uma imagem com nome:
      </p>
      <p>
        Coleção de exemplo
        <UiIcone
          nome="lock-fill"
          :tamanho="16"
          rotulo="Coleção privada"
          data-cy="guia-estilo-icones-com-rotulo"
        />
      </p>
    </section>

    <section
      class="guia-estilo-icones__secao"
      data-cy="guia-estilo-icones-curtida"
    >
      <h2>UiCurtida</h2>
      <p>
        Componente <strong>curtida</strong> do LINA (nó 4606:4125). Arquivo:
        <code>src/components/ui/UiCurtida.vue</code>. O coração de 18px dos
        comentários, com a contagem ao lado. O coração do menu da imagem é o
        favorito, outro elemento.
      </p>

      <div class="guia-estilo-icones__linha">
        <figure
          v-for="exemplo in CURTIDAS"
          :key="exemplo.nome"
          class="guia-estilo-icones__exemplo"
          :data-cy="`guia-estilo-curtida-${exemplo.nome}`"
        >
          <UiCurtida
            :model-value="exemplo.curtida"
            :total="exemplo.total"
            :inativo="exemplo.inativo"
          />
          <figcaption>{{ exemplo.legenda }}</figcaption>
        </figure>
      </div>

      <div class="guia-estilo-icones__experimente">
        <span>Experimente:</span>
        <UiCurtida
          v-model="curtido"
          :total="23 + (curtido ? 1 : 0)"
          data-cy="guia-estilo-curtida-interativa"
        />
      </div>

      <pre
        class="guia-estilo-icones__trecho"
      ><code>{{ TRECHO_CURTIDA }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-icones__api">
          <thead>
            <tr>
              <th scope="col">Figma</th>
              <th scope="col">Código</th>
              <th scope="col">Observação</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="linha in API_CURTIDA" :key="linha.codigo">
              <td>{{ linha.figma }}</td>
              <td>
                <code>{{ linha.codigo }}</code>
              </td>
              <td>{{ linha.obs }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 class="guia-estilo-icones__subtitulo">
        Interação
        <GuiaEstiloSelo tipo="decidido" decisao="dec-35" />
      </h3>
      <p>
        No hover, o contorno do coração fica Laranja_E; o preenchido continua só
        para o curtido, e nele só o cursor muda. O Laranja_C do Figma tem 1,8:1
        sobre o branco, e o coração quase some. O botão tem alvo de 24px, o nome
        "Curtir" e o estado em <code>aria-pressed</code>; a contagem fica fora
        do botão, como texto.
      </p>
    </section>

    <section
      class="guia-estilo-icones__secao"
      data-cy="guia-estilo-icones-licenca"
    >
      <h2>UiLicenca</h2>
      <p>
        Componente <strong>Creative Commons</strong> do LINA (nó 4231:1764).
        Arquivo: <code>src/components/ui/UiLicenca.vue</code>. As imagens das
        sete licenças, com os glifos empilhados, no tamanho natural: 42px de
        largura e um glifo a cada 50px.
      </p>
      <ul class="guia-estilo-icones__licencas" role="list">
        <li
          v-for="licenca in LICENCAS"
          :key="licenca"
          class="guia-estilo-icones__exemplo"
          :data-cy="`guia-estilo-licenca-${licenca.replace(/ /g, '-')}`"
        >
          <UiLicenca :licenca="licenca" />
          <code>{{ licenca }}</code>
        </li>
      </ul>

      <pre
        class="guia-estilo-icones__trecho"
      ><code>{{ TRECHO_LICENCA }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-icones__api">
          <thead>
            <tr>
              <th scope="col">Figma</th>
              <th scope="col">Código</th>
              <th scope="col">Observação</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="linha in API_LICENCA" :key="linha.codigo">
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
      class="guia-estilo-icones__secao"
      data-cy="guia-estilo-icones-carregando"
    >
      <h2>UiCarregando</h2>
      <p>
        Componente <strong>loading-icone</strong> do LINA (nó 4483:124).
        Arquivo: <code>src/components/ui/UiCarregando.vue</code>. A marca do
        Arquigrafia preenchida trecho a trecho: Azul_C no trilho e Azul_M no que
        já foi, em 5 passos de 200ms, sem transição, como no protótipo do Figma.
      </p>
      <div class="guia-estilo-icones__linha">
        <figure
          class="guia-estilo-icones__exemplo"
          data-cy="guia-estilo-carregando-ciclo"
        >
          <UiCarregando />
          <figcaption>Em ciclo</figcaption>
        </figure>
        <figure
          v-for="passo in 5"
          :key="passo"
          class="guia-estilo-icones__exemplo"
          :data-cy="`guia-estilo-carregando-passo-${passo}`"
        >
          <UiCarregando :passo="passo" />
          <figcaption>
            <code>:passo="{{ passo }}"</code>
          </figcaption>
        </figure>
      </div>

      <pre
        class="guia-estilo-icones__trecho"
      ><code>{{ TRECHO_CARREGANDO }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-icones__api">
          <thead>
            <tr>
              <th scope="col">Figma</th>
              <th scope="col">Código</th>
              <th scope="col">Observação</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="linha in API_CARREGANDO" :key="linha.codigo">
              <td>{{ linha.figma }}</td>
              <td>
                <code>{{ linha.codigo }}</code>
              </td>
              <td>{{ linha.obs }}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3 class="guia-estilo-icones__subtitulo">
        Movimento e leitor de tela
        <GuiaEstiloSelo tipo="decidido" decisao="dec-36" />
      </h3>
      <p>
        Com o movimento reduzido no sistema, o ciclo para no passo 3: o desenho
        pela metade ainda indica que algo está em andamento. O componente é uma
        região de status com o texto "Carregando", escondido na tela.
      </p>
    </section>

    <section
      class="guia-estilo-icones__secao"
      data-cy="guia-estilo-icones-pinos"
    >
      <h2>Pinos do mapa</h2>
      <p>
        Componente <strong>pin</strong> do LINA (nó 2491:1164), com 18
        variantes. Os pinos são desenhados pelo mapa
        (<code>src/helpers/mapIcons.js</code>) e ficam lá até a troca da área
        Mapa. A tabela registra o que vai mudar.
      </p>
      <div class="table-responsive">
        <table class="table guia-estilo-icones__api">
          <thead>
            <tr>
              <th scope="col">Parte</th>
              <th scope="col">Figma</th>
              <th scope="col">Código hoje</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="linha in PINOS" :key="linha.parte">
              <td>{{ linha.parte }}</td>
              <td>{{ linha.figma }}</td>
              <td>{{ linha.codigo }}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <section class="guia-estilo-icones__secao">
      <h2>Ainda não existe</h2>
      <ul>
        <li>
          Os ícones <code>cores</code> e <code>azul</code> da biblioteca própria
          são imagens; entram quando a busca por cor existir.
        </li>
        <li>
          Os ícones das telas ainda não usam estes componentes; a troca vem
          depois. Nos comentários, o coração não curtido passa a vazado em
          Cinza_M; na imagem, as licenças de três glifos voltam ao tamanho
          natural (hoje ficam reduzidas a 120px de altura).
        </li>
        <li>
          O carregamento ainda não substitui os spinners do site; onde ele
          entra, além do envio de imagens, se decide na troca.
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";
import GuiaEstiloSelo from "@/components/guiaEstilo/GuiaEstiloSelo.vue";
import UiCarregando from "@/components/ui/UiCarregando.vue";
import UiCurtida from "@/components/ui/UiCurtida.vue";
import UiIcone from "@/components/ui/UiIcone.vue";
import UiLicenca from "@/components/ui/UiLicenca.vue";

defineOptions({ name: "GuiaEstiloIcones" });

const TAMANHOS = [12, 16, 20, 24, 36];

const CORES = [
  { token: "Cinza_E", uso: "ações sobre fundo claro" },
  { token: "Cinza_M", uso: "ícones de apoio e a biblioteca" },
  { token: "Preto", uso: "junto de texto" },
  { token: "Laranja_E", uso: "hover e selecionado" },
  { token: "Off_white", uso: "sobre fundo escuro", escuro: true },
  { token: "Branco", uso: "sobre laranja ou escuro", escuro: true },
];

const LOGOS_BOOTSTRAP = [
  "facebook",
  "whatsapp",
  "twitter-x",
  "instagram",
  "linkedin",
];

const PROPRIOS = [
  { nome: "logo-orcid", figma: "logo_ORCID" },
  { nome: "logo-lattes", figma: "logo_lattes" },
  { nome: "logo-iiif", figma: "logo_IIIF" },
  { nome: "logo-google", figma: "logo_google" },
  { nome: "mar-de-imagens", figma: "sea" },
  { nome: "dados", figma: "dados" },
  { nome: "conexao", figma: "conexão" },
  { nome: "ordenacao-recentes", figma: "ordenacao-tempo=recentes" },
  { nome: "ordenacao-antigas", figma: "ordenacao-tempo=antigas" },
  { nome: "busca-vazia", figma: "busca-vazia", tamanho: 85 },
];

const CURTIDAS = [
  { nome: "padrao", curtida: false, total: 8, legenda: "Não curtido" },
  { nome: "curtida", curtida: true, total: 24, legenda: "Curtido" },
  { nome: "sem-total", curtida: false, total: null, legenda: "Sem contagem" },
  {
    nome: "inativa",
    curtida: false,
    total: 3,
    inativo: true,
    legenda: "Inativo",
  },
];

const curtido = ref(false);

const TRECHO_CURTIDA = `<UiCurtida v-model="comentario.curtido" :total="comentario.curtidas" />`;

const API_CURTIDA = [
  {
    figma: "Propriedade 1=default / pressionado",
    codigo: 'v-model="curtido"',
    obs: "Coração vazado em Cinza_M; curtido, preenchido em Laranja_E.",
  },
  {
    figma: "Propriedade 1=hover",
    codigo: "automático",
    obs: "Contorno em Laranja_E (dec-35).",
  },
  {
    figma: "contagem ao lado (telas)",
    codigo: ':total="24"',
    obs: "14px em Preto, a 8px do coração; sem total, some.",
  },
  {
    figma: "—",
    codigo: 'rotulo="Curtir"',
    obs: "Nome do botão; o estado vai em aria-pressed.",
  },
  {
    figma: "—",
    codigo: "inativo",
    obs: "Desativa, em Cinza_C, com o cursor de bloqueio (dec-27).",
  },
];

const LICENCAS = [
  "CC BY",
  "CC BY-SA",
  "CC BY-NC",
  "CC BY-NC-SA",
  "CC BY-ND",
  "CC BY-NC-ND",
  "CC0",
];

const TRECHO_LICENCA = `<UiLicenca licenca="CC BY-NC-SA" />
<UiLicenca licenca="CC0" alt="" /> <!-- com o nome escrito ao lado -->`;

const API_LICENCA = [
  {
    figma: "licença=CC BY … CC0",
    codigo: 'licenca="CC BY-NC"',
    obs: "Os sete valores do Figma.",
  },
  {
    figma: "—",
    codigo: 'alt=""',
    obs: 'Padrão: "Licença Creative Commons BY-NC". Vazio quando o nome aparece ao lado.',
  },
];

const TRECHO_CARREGANDO = `<UiCarregando v-if="enviando" texto="Enviando imagens" />
<UiCarregando :passo="Math.ceil(progresso / 20)" /> <!-- progresso conhecido -->`;

const API_CARREGANDO = [
  {
    figma: "etapa=1/5 … 5/5 (protótipo de 200ms)",
    codigo: "automático",
    obs: "Ciclo de 1s; parado no passo 3 com o movimento reduzido (dec-36).",
  },
  {
    figma: "etapa=3/5",
    codigo: ':passo="3"',
    obs: "Para o ciclo num passo, para um progresso conhecido.",
  },
  {
    figma: "—",
    codigo: 'texto="Enviando imagens"',
    obs: 'Lido pelo leitor de tela; padrão "Carregando".',
  },
];

const PINOS = [
  {
    parte: "Tipos",
    figma: "imagem, obra e áudio, com o ícone em Off_white",
    codigo: "imagem (câmera) e obra (prédio); não há áudio",
  },
  {
    parte: "Ativo",
    figma: "Preto; áudio em Cinza_E",
    codigo: "Cinza_E para todos",
  },
  {
    parte: "Selecionado",
    figma: "pela cor do tipo: imagem Laranja_M, obra Azul_M, áudio Positivo_M",
    codigo:
      "Laranja_M para todos; na edição de percurso, obra em #3B6EA5, fora da paleta",
  },
  {
    parte: "Percurso",
    figma: "Laranja_E, com o número num círculo Preto de borda Branca",
    codigo:
      "paradas numeradas em Preto ou Laranja_M; gota branca com disco preto na edição",
  },
  {
    parte: "Grupo",
    figma: "círculo com a contagem em Branco, de 28, 38 ou 44px",
    codigo:
      "círculo do MapLibre de 20, 30 ou 40px de raio, laranja se tiver o selecionado",
  },
];

const COM_MARCA = ["search", "calendar2-week", "sliders"];

const ORDENACAO = ["ordenacao-recentes", "ordenacao-antigas"];

const TRECHO = `<UiIcone nome="download" />
<UiIcone nome="logo-orcid" :tamanho="16" />
<UiIcone nome="search" marca />
<UiIcone nome="lock-fill" :tamanho="16" rotulo="Coleção privada" />`;

const API = [
  {
    figma: "Biblioteca_ícones_padrão",
    codigo: 'nome="download"',
    obs: "Bootstrap Icons, sem o prefixo bi-.",
  },
  {
    figma: "Biblioteca_ícones_arquigrafia",
    codigo: 'nome="logo-orcid"',
    obs: "Os nomes da biblioteca própria, abaixo.",
  },
  {
    figma: "tamanho da instância",
    codigo: ':tamanho="20"',
    obs: 'Em px, ou o token do componente, como "var(--curtida-icone)"; padrão 24, o da biblioteca.',
  },
  {
    figma: "cor da instância",
    codigo: "cor do texto em volta",
    obs: "currentColor: quem usa o ícone decide a cor.",
  },
  {
    figma: "search_active e similares",
    codigo: "marca",
    obs: "Bolinha Laranja_M com anel Off_white.",
  },
  {
    figma: "—",
    codigo: 'rotulo="Coleção privada"',
    obs: "Só quando o ícone sozinho diz algo; vazio, é decorativo.",
  },
];
</script>

<style scoped>
.guia-estilo-icones {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-xg);
}

.guia-estilo-icones__secao {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-m);
}

.guia-estilo-icones__secao h2,
.guia-estilo-icones__secao p,
.guia-estilo-icones__secao ul {
  margin: 0;
}

.guia-estilo-icones__secao h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
}

.guia-estilo-icones__linha {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: var(--espaco-g);
}

.guia-estilo-icones__exemplo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--espaco-pp);
  margin: 0;
  color: var(--Cinza_M);
}

.guia-estilo-icones__exemplo figcaption,
.guia-estilo-icones__exemplo code,
.guia-estilo-icones__figma {
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-icones__figma {
  color: var(--Cinza_M);
}

.guia-estilo-icones__grade {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: var(--espaco-g);
  padding: 0;
  list-style: none;
}

.guia-estilo-icones__licencas {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: var(--espaco-g);
  padding: 0;
  list-style: none;
}

.guia-estilo-icones__cores {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: var(--espaco-p);
  padding: 0;
  list-style: none;
}

.guia-estilo-icones__cor {
  display: flex;
  align-items: center;
  gap: var(--espaco-p);
  padding: var(--espaco-p);
  border: 1px solid var(--Cinza_C);
  border-radius: var(--espaco-pp);
}

.guia-estilo-icones__cor-texto {
  color: var(--Preto);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-icones__cor--escuro {
  background-color: var(--Cinza_E);
}

.guia-estilo-icones__cor--escuro .guia-estilo-icones__cor-texto {
  color: var(--Branco);
}

.guia-estilo-icones__experimente {
  display: flex;
  align-items: center;
  gap: var(--espaco-p);
}

.guia-estilo-icones__subtitulo {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
  margin: 0;
}

.guia-estilo-icones__trecho {
  margin: 0;
  padding: var(--espaco-m);
  background-color: var(--Off_white);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-icones__api {
  font-size: var(--p-fs);
}
</style>
