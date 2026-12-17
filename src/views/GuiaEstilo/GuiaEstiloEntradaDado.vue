<template>
  <div class="guia-estilo-entrada-dado">
    <section
      class="guia-estilo-entrada-dado__secao"
      data-cy="guia-estilo-entrada-dado"
    >
      <h2>UiEntradaDado</h2>
      <p>
        Componente <strong>entrada_dado</strong> do LINA (nó 2358:1915, página
        Entrada de dado). Arquivo:
        <code>src/components/ui/UiEntradaDado.vue</code>.
      </p>
      <p>
        Envolve um campo com o título, o ícone de ajuda e o texto de apoio. O
        campo do Design System colocado dentro dela recebe sozinho o id, a
        descrição e o estado: clicar no título leva ao campo, e o leitor de tela
        lê o texto de apoio.
      </p>

      <fieldset
        class="guia-estilo-entrada-dado__controle"
        data-cy="guia-estilo-entrada-dado-estado"
      >
        <legend>Estado do exemplo</legend>
        <UiSeletor
          v-for="opcao in ESTADOS"
          :key="opcao"
          v-model="estado"
          :valor="opcao"
          :texto="opcao"
          name="guia-estilo-entrada-dado-estado"
        />
      </fieldset>

      <div class="guia-estilo-entrada-dado__exemplos">
        <figure
          class="guia-estilo-entrada-dado__exemplo"
          data-cy="guia-estilo-entrada-dado-curto"
        >
          <UiEntradaDado
            titulo="Nome"
            ajuda="Como você quer ser chamado no site."
            :apoio="apoioDoEstado"
            :estado="estado"
          >
            <UiCaixaTexto v-model="nome" placeholder="Digite seu nome" />
          </UiEntradaDado>
          <figcaption>Texto curto, com ajuda e texto de apoio.</figcaption>
        </figure>
        <figure
          class="guia-estilo-entrada-dado__exemplo"
          data-cy="guia-estilo-entrada-dado-publico"
        >
          <UiEntradaDado
            v-model:publico="cidadePublica"
            titulo="Cidade"
            ajuda="Cidade onde você mora."
            :estado="estado"
          >
            <UiCaixaTexto v-model="cidade" placeholder="Digite sua cidade" />
          </UiEntradaDado>
          <figcaption>
            Com a linha do toggle. v-model:publico:
            <code>{{ cidadePublica }}</code>
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-entrada-dado__exemplo guia-estilo-entrada-dado__exemplo--largo"
          data-cy="guia-estilo-entrada-dado-longo"
        >
          <UiEntradaDado
            titulo="Mini biografia"
            ajuda="Conte um pouco sobre você."
            :estado="estado"
          >
            <UiCaixaTexto
              v-model="biografia"
              multilinha
              maxlength="500"
              contador
              placeholder="Digite sua mini biografia"
            />
          </UiEntradaDado>
          <figcaption>Texto longo, com contador de caracteres.</figcaption>
        </figure>
        <figure
          class="guia-estilo-entrada-dado__exemplo"
          data-cy="guia-estilo-entrada-dado-contador"
        >
          <UiEntradaDado
            titulo="Título da coleção"
            apoio="Preenchimento obrigatório."
            :estado="estado"
          >
            <UiCaixaTexto
              v-model="tituloColecao"
              maxlength="255"
              contador
              placeholder="Crie um título para sua coleção"
            />
          </UiEntradaDado>
          <figcaption>Contador abaixo do texto de apoio.</figcaption>
        </figure>
        <figure
          class="guia-estilo-entrada-dado__exemplo guia-estilo-entrada-dado__exemplo--largo"
          data-cy="guia-estilo-entrada-dado-grupo"
        >
          <UiEntradaDado
            titulo="Item problemático"
            ajuda="Escolha a parte da imagem com problema."
            :apoio="apoioDoEstado"
            :estado="estado"
            grupo
          >
            <UiSeletor
              v-for="opcao in ITENS"
              :key="opcao"
              v-model="item"
              :valor="opcao"
              :texto="opcao"
              name="guia-estilo-entrada-dado-item"
            />
          </UiEntradaDado>
          <figcaption>
            <code>grupo</code> (Campo=itens). v-model: <code>{{ item }}</code>
          </figcaption>
        </figure>
      </div>
      <pre
        class="guia-estilo-entrada-dado__trecho"
      ><code>{{ TRECHO }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-entrada-dado__api">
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

    <section class="guia-estilo-entrada-dado__secao">
      <h2>Estados</h2>
      <p>
        O estado da entrada de dado vale para o campo dentro dela: a borda e o
        texto de apoio mudam juntos. No erro, o texto de apoio e a borda ficam
        em Negativo_E, e o campo ganha aria-invalid.
      </p>
      <p>
        No validado, a borda fica em Positivo_M e o texto de apoio em
        Positivo_E.
        <GuiaEstiloSelo tipo="decidido" decisao="dec-13" />
      </p>
    </section>

    <section class="guia-estilo-entrada-dado__secao">
      <h2>Medidas</h2>
      <ul>
        <li>
          Título no estilo H3, em Gray-900, com o ícone de ajuda à direita: 8px
          acima e abaixo e 24px entre os dois no desktop; 4px e 12px no celular.
        </li>
        <li>
          O ícone de ajuda fica 12px para dentro da borda direita da caixa, no
          desktop e no celular. O recuo é do Figma: está no componente e em
          todas as telas com ajuda.
        </li>
        <li>
          No celular, o título tem 16px; o Figma pede 14px.
          <GuiaEstiloSelo tipo="diverge" />
        </li>
        <li>
          Ícone de ajuda (question-circle-fill) de 12px no desktop e 10px no
          celular, em Cinza_E, visível nos dois. A área de toque tem 24px.
        </li>
        <li>
          Texto de apoio no estilo rótulo, alinhado à direita, com 4px acima e
          abaixo.
        </li>
        <li>
          Linha do toggle: texto à esquerda e toggle à direita, com 8px acima no
          desktop (4px no celular) e 4px nos outros lados.
          <GuiaEstiloSelo tipo="decidido" decisao="dec-18" />
        </li>
        <li>
          Grupo: itens lado a lado, a 4px, cada um com 8px acima e 4px nos
          outros lados.
        </li>
      </ul>
    </section>

    <section class="guia-estilo-entrada-dado__secao">
      <h2>
        Contador de caracteres
        <GuiaEstiloSelo tipo="decidido" decisao="dec-26" />
      </h2>
      <p>
        Com <code>contador</code> e <code>maxlength</code> na caixa de texto, a
        linha do texto de apoio mostra "38 / 500 caracteres", à direita, no
        lugar de "Máximo 500 caracteres.". Se já houver texto de apoio, a
        contagem fica numa linha própria, logo abaixo dele, em qualquer largura:
        assim ela não empurra parte do texto para baixo enquanto se digita. O
        campo não deixa digitar além do limite; um texto antigo, mais longo,
        deixa a contagem em Negativo_E.
      </p>
    </section>

    <section class="guia-estilo-entrada-dado__secao">
      <h2>Ajuda</h2>
      <p>
        O texto da ajuda abre num popover, com o mouse sobre o ícone ou com o
        foco do teclado. O ícone também aparece no celular, onde o toque abre o
        popover.
      </p>
    </section>

    <section class="guia-estilo-entrada-dado__secao">
      <h2>Ainda não existe</h2>
      <ul>
        <li>
          Os campos atuais do site usam o UiField, que continua até a troca
          geral. Ela também passa a linha do toggle do perfil para este
          componente.
        </li>
        <li>
          As composições da página Entrada de dado do Figma: ano e intervalo,
          campo de tags, direitos de imagem e "Publicar como".
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { computed, ref } from "vue";
import GuiaEstiloSelo from "@/components/guiaEstilo/GuiaEstiloSelo.vue";
import UiCaixaTexto from "@/components/ui/UiCaixaTexto.vue";
import UiEntradaDado from "@/components/ui/UiEntradaDado.vue";
import UiSeletor from "@/components/ui/UiSeletor.vue";

defineOptions({ name: "GuiaEstiloEntradaDado" });

const ESTADOS = ["ativo", "erro", "validado"];
const ITENS = ["Imagem", "Dados", "Localização"];

const estado = ref("ativo");
const nome = ref("");
const cidade = ref("");
const cidadePublica = ref(true);
const biografia = ref("");
const tituloColecao = ref("");
const item = ref("Imagem");

const apoioDoEstado = computed(
  () =>
    ({
      ativo: "Preenchimento obrigatório.",
      erro: "Preencha este campo.",
      validado: "Tudo certo.",
    })[estado.value],
);

const TRECHO = `<UiEntradaDado
  titulo="Nome"
  ajuda="Como você quer ser chamado no site."
  apoio="Preenchimento obrigatório."
  :estado="nomeInvalido ? 'erro' : 'ativo'"
>
  <UiCaixaTexto v-model="nome" placeholder="Digite seu nome" />
</UiEntradaDado>

<UiEntradaDado v-model:publico="cidadePublica" titulo="Cidade">
  <UiCaixaTexto v-model="cidade" />
</UiEntradaDado>

<UiEntradaDado titulo="Item problemático" grupo>
  <UiSeletor v-model="item" valor="imagem" texto="Imagem" name="item" />
  <UiSeletor v-model="item" valor="dados" texto="Dados" name="item" />
</UiEntradaDado>`;

const API = [
  {
    figma: "Título do campo",
    codigo: 'titulo="Texto"',
    obs: "Obrigatório. Vira o label do campo (ou o nome do grupo).",
  },
  {
    figma: "question-circle-fill",
    codigo: 'ajuda="Texto"',
    obs: "Sem ajuda, o ícone não aparece.",
  },
  {
    figma: "Preenchimento obrigatório. (texto de apoio)",
    codigo: 'apoio="Texto"',
    obs: "Ligado ao campo por aria-describedby.",
  },
  {
    figma: "Estado=ativo / erro / validado",
    codigo: 'estado="ativo | erro | validado"',
    obs: "Passa para o campo dentro dela.",
  },
  {
    figma: "Campo=txt curto / txt longo",
    codigo: "<UiCaixaTexto> no slot",
    obs: "Com multilinha para o texto longo.",
  },
  {
    figma: "Campo=itens",
    codigo: "grupo",
    obs: 'Rádios ou checkboxes lado a lado, num grupo (role="group") com o título como nome.',
  },
  {
    figma: "Exibir informação em meu perfil público.",
    codigo: 'v-model:publico="booleano"',
    obs: "Mostra a linha do toggle. O texto muda com textoPublico.",
  },
  {
    figma: "— (contador)",
    codigo: 'contador maxlength="500" na caixa',
    obs: "Mostra a contagem no texto de apoio (dec-26).",
  },
  {
    figma: "—",
    codigo: 'id="nome"',
    obs: "Opcional; sem ele, um id é gerado. Outros controles recebem id, idTitulo, idApoio e estado pelo slot.",
  },
];
</script>

<style scoped>
.guia-estilo-entrada-dado {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-xg);
}

.guia-estilo-entrada-dado__secao {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-m);
}

.guia-estilo-entrada-dado__secao h2,
.guia-estilo-entrada-dado__secao p,
.guia-estilo-entrada-dado__secao ul {
  margin: 0;
}

.guia-estilo-entrada-dado__secao h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
}

.guia-estilo-entrada-dado__controle {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espaco-m);
  margin: 0;
  padding: 0;
  border: 0;
}

.guia-estilo-entrada-dado__controle legend {
  float: left;
  width: auto;
  margin: 0;
  font-size: var(--p-fs);
}

.guia-estilo-entrada-dado__exemplos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: var(--espaco-gg);
}

.guia-estilo-entrada-dado__exemplo {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--espaco-pp);
  min-width: 0;
  margin: 0;
}

.guia-estilo-entrada-dado__exemplo--largo {
  grid-column: 1 / -1;
}

.guia-estilo-entrada-dado__exemplo figcaption {
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-entrada-dado__trecho {
  margin: 0;
  padding: var(--espaco-m);
  background-color: var(--Off_white);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-entrada-dado__api {
  font-size: var(--p-fs);
}
</style>
