<template>
  <div class="guia-estilo-checkbox">
    <section class="guia-estilo-checkbox__secao" data-cy="guia-estilo-checkbox">
      <h2>UiCheckbox</h2>
      <p>
        Componente <strong>checkbox</strong> do LINA (nó 4781:5690). Arquivo:
        <code>src/components/ui/UiCheckbox.vue</code>.
      </p>
      <p>
        Marca ou desmarca uma opção, independente das outras. No Figma, aparece
        sem texto, sobre os cards de imagem de Coleções, para escolher várias
        imagens. O desenho são os ícones <code>square</code> e
        <code>check-square</code> do Bootstrap Icons, sobre fundo Branco.
      </p>

      <div
        class="guia-estilo-checkbox__card"
        data-cy="guia-estilo-checkbox-card"
      >
        <img :src="fotoExemplo" alt="" />
        <UiCheckbox
          v-model="imagemEscolhida"
          class="guia-estilo-checkbox__sobre-imagem"
          aria-label="Escolher a imagem"
        />
      </div>
      <pre
        class="guia-estilo-checkbox__trecho"
      ><code>{{ TRECHO_CARD }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-checkbox__api">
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
      class="guia-estilo-checkbox__secao"
      data-cy="guia-estilo-checkbox-texto"
    >
      <h2>Com texto <GuiaEstiloSelo tipo="decidido" decisao="dec-18" /></h2>
      <p>
        O Figma não tem checkbox com texto. Aqui, o texto fica no estilo
        parágrafo (14px), em Cinza_E, a 8px da caixa: maior que o do
        <RouterLink :to="{ name: 'guia-estilo-seletor' }">Seletor</RouterLink>,
        para acompanhar a caixa de 24px. Clicar no texto também marca.
      </p>
      <UiCheckbox v-model="aproximada" texto="Data aproximada" />
      <p class="guia-estilo-checkbox__valor">
        v-model: <code>{{ aproximada }}</code>
      </p>

      <fieldset
        class="guia-estilo-checkbox__grupo"
        data-cy="guia-estilo-checkbox-lista"
      >
        <legend>Licenças</legend>
        <UiCheckbox
          v-for="licenca in LICENCAS"
          :key="licenca"
          v-model="licencas"
          :valor="licenca"
          :texto="licenca"
        />
      </fieldset>
      <p
        class="guia-estilo-checkbox__valor"
        data-cy="guia-estilo-checkbox-lista-valor"
      >
        v-model: <code>{{ JSON.stringify(licencas) }}</code>
      </p>
      <pre
        class="guia-estilo-checkbox__trecho"
      ><code>{{ TRECHO_TEXTO }}</code></pre>
    </section>

    <section
      class="guia-estilo-checkbox__secao"
      data-cy="guia-estilo-checkbox-estados"
    >
      <h2>Estados</h2>
      <div class="guia-estilo-checkbox__grade">
        <figure
          v-for="estado in ESTADOS"
          :key="estado.id"
          class="guia-estilo-checkbox__exemplo"
          :data-cy="`guia-estilo-checkbox-${estado.id}`"
        >
          <UiCheckbox
            v-model="marcados[estado.id]"
            texto="Rótulo"
            :disabled="estado.inativo"
          />
          <figcaption>
            <span class="guia-estilo-checkbox__figma">{{ estado.figma }}</span>
            <code>{{ estado.trecho }}</code>
          </figcaption>
        </figure>
      </div>
      <p class="guia-estilo-checkbox__nota">
        <GuiaEstiloSelo tipo="decidido" decisao="dec-19" />
        O Figma não tem o inativo. Aqui, a caixa e o texto ficam em Cinza_C,
        como no Seletor inativo. O cursor vira o de bloqueio.
        <GuiaEstiloSelo tipo="decidido" decisao="dec-27" />
      </p>
    </section>

    <section class="guia-estilo-checkbox__secao">
      <h2>Medidas</h2>
      <ul>
        <li>
          Caixa de 24px, com fundo Branco e cantos de 3px; desenho em Cinza_M.
        </li>
        <li>O mesmo tamanho no desktop e no mobile.</li>
      </ul>
    </section>

    <section class="guia-estilo-checkbox__secao">
      <h2>Hover <GuiaEstiloSelo tipo="decidido" decisao="dec-20" /></h2>
      <p>Só o cursor muda, na caixa e no texto.</p>
    </section>

    <section class="guia-estilo-checkbox__secao">
      <h2>Foco</h2>
      <p>
        Segue o
        <RouterLink :to="{ name: 'guia-estilo-tokens' }"
          >padrão de foco</RouterLink
        >
        do Design System, desenhado em volta da caixa. Use Tab e espaço nos
        exemplos acima para conferir.
      </p>
    </section>

    <section class="guia-estilo-checkbox__secao">
      <h2>Ainda não existe</h2>
      <ul>
        <li>
          A seleção completa de uma imagem, como no Figma de Coleções: além do
          check, a imagem ganha borda Laranja_E e uma camada laranja. Entra na
          etapa Cards, junto com o card de imagem.
        </li>
        <li>Estado indeterminado (parte de uma lista marcada).</li>
        <li>
          Os checkboxes atuais do site ainda não usam este componente; a troca
          vem depois.
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";
import fotoExemplo from "@/assets/about_project_img_06.jpg";
import GuiaEstiloSelo from "@/components/guiaEstilo/GuiaEstiloSelo.vue";
import UiCheckbox from "@/components/ui/UiCheckbox.vue";

defineOptions({ name: "GuiaEstiloCheckbox" });

const imagemEscolhida = ref(false);
const aproximada = ref(true);
const LICENCAS = ["CC BY", "CC BY-SA", "CC BY-NC"];
const licencas = ref(["CC BY"]);

const ESTADOS = [
  {
    id: "desmarcado",
    figma: "selecionado=false",
    marcado: false,
    inativo: false,
    trecho: '<UiCheckbox v-model="aceito" texto="Rótulo" />',
  },
  {
    id: "marcado",
    figma: "selecionado=true",
    marcado: true,
    inativo: false,
    trecho: "(quando o v-model é true)",
  },
  {
    id: "inativo",
    figma: "— (inativo)",
    marcado: false,
    inativo: true,
    trecho: "<UiCheckbox … disabled />",
  },
  {
    id: "inativo-marcado",
    figma: "— (inativo e marcado)",
    marcado: true,
    inativo: true,
    trecho: "<UiCheckbox … disabled />",
  },
];

// Cada exemplo tem o seu v-model, para continuar interativo.
const marcados = ref(Object.fromEntries(ESTADOS.map((e) => [e.id, e.marcado])));

const TRECHO_CARD = `<UiCheckbox v-model="escolhida" aria-label="Escolher a imagem" />`;

const TRECHO_TEXTO = `<UiCheckbox v-model="aproximada" texto="Data aproximada" />

<UiCheckbox
  v-for="licenca in ['CC BY', 'CC BY-SA', 'CC BY-NC']"
  :key="licenca"
  v-model="licencas"
  :valor="licenca"
  :texto="licenca"
/>`;

const API = [
  {
    figma: "selecionado true / false",
    codigo: 'v-model="variavel"',
    obs: "true ou false. Com uma lista no v-model, use também valor.",
  },
  {
    figma: "—",
    codigo: 'valor="..."',
    obs: "Valor que o checkbox põe ou tira da lista do v-model.",
  },
  {
    figma: "— (inativo)",
    codigo: "disabled",
    obs: "Atributo nativo do HTML. Caixa e texto em Cinza_C.",
  },
  {
    figma: "—",
    codigo: 'texto="Rótulo"',
    obs: "Opcional, em 14px. Sem texto, informe um aria-label.",
  },
  {
    figma: "—",
    codigo: 'name="..." id="..."',
    obs: "Vão para o input, como required e aria-*. class e style ficam na raiz.",
  },
];
</script>

<style scoped>
.guia-estilo-checkbox {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-xg);
}

.guia-estilo-checkbox__secao {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--espaco-m);
}

.guia-estilo-checkbox__secao > .table-responsive,
.guia-estilo-checkbox__trecho {
  align-self: stretch;
}

.guia-estilo-checkbox__secao h2,
.guia-estilo-checkbox__secao p,
.guia-estilo-checkbox__secao ul {
  margin: 0;
}

.guia-estilo-checkbox__secao h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
}

/* Como no card de imagem de Coleções: o checkbox no canto da imagem. */
.guia-estilo-checkbox__card {
  position: relative;
  width: 12rem;
}

.guia-estilo-checkbox__card img {
  display: block;
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
}

.guia-estilo-checkbox__sobre-imagem {
  position: absolute;
  top: var(--espaco-pp);
  right: var(--espaco-pp);
}

.guia-estilo-checkbox__grupo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--espaco-p);
  margin: 0;
}

.guia-estilo-checkbox__grupo legend {
  margin-bottom: var(--espaco-pp);
  font-size: var(--p-fs);
  line-height: var(--p-lh);
}

.guia-estilo-checkbox__valor,
.guia-estilo-checkbox__nota {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
  color: var(--Cinza_E);
  font-size: var(--rotulo-fs);
}

.guia-estilo-checkbox__grade {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
  gap: var(--espaco-g);
  align-self: stretch;
}

.guia-estilo-checkbox__exemplo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--espaco-pp);
  margin: 0;
}

.guia-estilo-checkbox__exemplo figcaption {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-ppp);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-checkbox__figma {
  color: var(--Cinza_M);
}

.guia-estilo-checkbox__trecho {
  margin: 0;
  padding: var(--espaco-m);
  background-color: var(--Off_white);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-checkbox__api {
  font-size: var(--p-fs);
}
</style>
