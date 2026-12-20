<template>
  <div class="guia-estilo-thumbnail">
    <section
      class="guia-estilo-thumbnail__secao"
      data-cy="guia-estilo-thumbnail"
    >
      <h2>UiThumbnail</h2>
      <p>
        Componente <strong>thumbnail</strong> do LINA (nó 2715:97, página
        Thumbnails). Arquivo: <code>src/components/ui/UiThumbnail.vue</code>.
      </p>
      <p>
        A miniatura de uma imagem, numa faixa onde se escolhe a imagem mostrada
        em tamanho grande, como no envio de imagens. É um botão; o selecionado
        tem o traço azul. Os selos de dados completos e de erro vêm das telas de
        envio.
      </p>

      <div class="guia-estilo-thumbnail__exemplos">
        <figure
          v-for="exemplo in ESTADOS"
          :key="exemplo.status"
          class="guia-estilo-thumbnail__exemplo"
          :data-cy="`guia-estilo-thumbnail-${exemplo.status}`"
        >
          <UiThumbnail
            :status="exemplo.status"
            :src="exemplo.status === 'adicionar' ? '' : fotoA"
            :rotulo="exemplo.rotulo"
          />
          <figcaption>
            <code>status="{{ exemplo.status }}"</code>
          </figcaption>
        </figure>
        <figure
          v-for="exemplo in MARCAS"
          :key="exemplo.nome"
          class="guia-estilo-thumbnail__exemplo"
          :data-cy="`guia-estilo-thumbnail-${exemplo.nome}`"
        >
          <UiThumbnail
            :status="exemplo.status"
            :src="fotoB"
            :marca="exemplo.marca"
            :rotulo="exemplo.rotulo"
          />
          <figcaption>{{ exemplo.legenda }}</figcaption>
        </figure>
        <figure
          class="guia-estilo-thumbnail__exemplo"
          data-cy="guia-estilo-thumbnail-quebrada"
        >
          <UiThumbnail :src="IMAGEM_QUEBRADA" rotulo="Imagem sem prévia" />
          <figcaption>Imagem que não carrega.</figcaption>
        </figure>
      </div>

      <pre class="guia-estilo-thumbnail__trecho"><code>{{ TRECHO }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-thumbnail__api">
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
      class="guia-estilo-thumbnail__secao"
      data-cy="guia-estilo-thumbnail-faixa"
    >
      <h2>Faixa de imagens</h2>
      <p>
        Como no envio: o primeiro item adiciona imagens, e clicar numa miniatura
        a seleciona. Os itens ficam a 12px um do outro.
      </p>
      <ul class="guia-estilo-thumbnail__faixa" role="list">
        <li>
          <UiThumbnail
            status="adicionar"
            rotulo="Adicionar imagens"
            @click="adicionadas += 1"
          />
        </li>
        <li v-for="(imagem, indice) in FAIXA" :key="indice">
          <UiThumbnail
            :status="indice === selecionada ? 'selecionado' : 'ativo'"
            :src="imagem.src"
            :marca="imagem.marca"
            :rotulo="`Imagem ${indice + 1} de ${FAIXA.length}${imagem.nota}`"
            @click="selecionada = indice"
          />
        </li>
      </ul>
      <p class="guia-estilo-thumbnail__legenda">
        Selecionada:
        <code data-cy="guia-estilo-thumbnail-selecionada">{{
          selecionada + 1
        }}</code>
        · cliques em adicionar:
        <code data-cy="guia-estilo-thumbnail-adicionadas">{{
          adicionadas
        }}</code>
      </p>
    </section>

    <section class="guia-estilo-thumbnail__secao">
      <h2>Medidas</h2>
      <ul>
        <li>108×80px no desktop e 86×64px no celular, com raio de 5px.</li>
        <li>
          Selecionado: traço Azul_M de 6px no desktop e 3px no celular, centrado
          na borda (metade por dentro, metade por fora).
        </li>
        <li>Inativo: a imagem a 20% sobre o Branco.</li>
        <li>
          Adicionar: fundo Branco, traço Cinza_E de 0,3px e ícone de mais em
          Cinza_M, de 36px no desktop e 24px no celular.
        </li>
        <li>
          Selos: Positivo_M ou Negativo_M a 50% sobre a imagem, com o ícone em
          Branco, do tamanho do ícone de mais.
        </li>
      </ul>
    </section>

    <section class="guia-estilo-thumbnail__secao">
      <h2>
        Interação
        <GuiaEstiloSelo tipo="decidido" decisao="dec-33" />
      </h2>
      <p>
        No hover, só o cursor muda; no adicionar, o ícone fica Laranja_E. O foco
        é o contorno Laranja_E, afastado 2px além do traço azul no selecionado.
        O inativo fica desativado. O nome do botão diz o que o selo mostra, como
        "Imagem 2 de 5, dados completos".
      </p>
    </section>

    <section class="guia-estilo-thumbnail__secao">
      <h2>Ainda não existe</h2>
      <ul>
        <li>
          A faixa com rolagem e as setas do envio continuam no painel de envio
          de imagens até a troca geral.
        </li>
        <li>
          As prévias de imagem dos modais (coleção, denúncia e compartilhamento)
          não são thumbnails e ficam como estão.
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";
// Imagens que nenhuma tela importa (ou que o guia já compartilhava): assim o
// build com o guia não muda os arquivos das telas.
import fotoB from "@/assets/about_project_img_06.jpg";
import fotoA from "@/assets/casa-com-plantas.jpg";
import GuiaEstiloSelo from "@/components/guiaEstilo/GuiaEstiloSelo.vue";
import UiThumbnail from "@/components/ui/UiThumbnail.vue";

defineOptions({ name: "GuiaEstiloThumbnail" });

// Um PNG vazio: o navegador não consegue desenhá-lo e dispara o erro.
const IMAGEM_QUEBRADA = "data:image/png;base64,";

const ESTADOS = [
  { status: "ativo", rotulo: "Imagem de exemplo" },
  { status: "selecionado", rotulo: "Imagem de exemplo, selecionada" },
  { status: "inativo", rotulo: "Imagem de exemplo, indisponível" },
  { status: "adicionar", rotulo: "Adicionar imagens" },
];

const MARCAS = [
  {
    nome: "completo",
    marca: "completo",
    status: "ativo",
    rotulo: "Imagem de exemplo, dados completos",
    legenda: 'marca="completo"',
  },
  {
    nome: "erro",
    marca: "erro",
    status: "ativo",
    rotulo: "Imagem de exemplo, dados incompletos",
    legenda: 'marca="erro"',
  },
  {
    nome: "selecionado-completo",
    marca: "completo",
    status: "selecionado",
    rotulo: "Imagem de exemplo, selecionada, dados completos",
    legenda: "Selecionado com selo.",
  },
];

const FAIXA = [
  { src: fotoA, marca: "completo", nota: ", dados completos" },
  { src: fotoB, marca: "erro", nota: ", dados incompletos" },
  { src: fotoA, marca: "", nota: "" },
  { src: fotoB, marca: "", nota: "" },
];

const selecionada = ref(0);
const adicionadas = ref(0);

const TRECHO = `<UiThumbnail status="adicionar" rotulo="Adicionar imagens" @click="abrirArquivos" />

<UiThumbnail
  v-for="(imagem, indice) in imagens"
  :key="imagem.id"
  :status="indice === selecionada ? 'selecionado' : 'ativo'"
  :src="imagem.url"
  :marca="imagem.completa ? 'completo' : ''"
  :rotulo="\`Imagem \${indice + 1} de \${imagens.length}\`"
  @click="selecionada = indice"
/>`;

const API = [
  {
    figma: "status=selecionado / ativo / inativo / adicionar",
    codigo: 'status="ativo | selecionado | inativo | adicionar"',
    obs: "Padrão: ativo. O selecionado recebe aria-current; o inativo fica desativado.",
  },
  {
    figma: "dispositivo=desk / mobile",
    codigo: "automático (768px)",
    obs: "108×80 ou 86×64; muda também o traço e o ícone.",
  },
  {
    figma: "image",
    codigo: 'src="url"',
    obs: "Sem imagem, ou se ela não carregar, um ícone de arquivo.",
  },
  {
    figma: "selos das telas de envio",
    codigo: 'marca="completo | erro"',
    obs: "Positivo_M ou Negativo_M a 50% com ícone Branco.",
  },
  {
    figma: "—",
    codigo: 'rotulo="Imagem 2 de 5"',
    obs: "Obrigatório: o nome do botão, com o que o selo indica.",
  },
];
</script>

<style scoped>
.guia-estilo-thumbnail {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-xg);
}

.guia-estilo-thumbnail__secao {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-m);
}

.guia-estilo-thumbnail__secao h2,
.guia-estilo-thumbnail__secao p,
.guia-estilo-thumbnail__secao ul {
  margin: 0;
}

.guia-estilo-thumbnail__secao h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
}

.guia-estilo-thumbnail__exemplos {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espaco-g);
}

.guia-estilo-thumbnail__exemplo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--espaco-pp);
  margin: 0;
}

.guia-estilo-thumbnail__exemplo figcaption,
.guia-estilo-thumbnail__legenda {
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

/* A rolagem corta o que passa da faixa: o padding deixa à mostra o traço da
   seleção e o contorno de foco, que ficam até 7px para fora. */
.guia-estilo-thumbnail__faixa {
  display: flex;
  gap: var(--espaco-p);
  margin: 0;
  padding: var(--espaco-pp);
  overflow-x: auto;
  list-style: none;
}

.guia-estilo-thumbnail__trecho {
  margin: 0;
  padding: var(--espaco-m);
  background-color: var(--Off_white);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-thumbnail__api {
  font-size: var(--p-fs);
}
</style>
