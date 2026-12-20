<template>
  <div class="guia-estilo-alerta">
    <section class="guia-estilo-alerta__secao" data-cy="guia-estilo-alerta">
      <h2>UiAlerta</h2>
      <p>
        Componente <strong>Alerta</strong> do LINA (nó 2260:2659, página
        Alertas). Arquivo: <code>src/components/ui/UiAlerta.vue</code>.
      </p>
      <p>
        Mensagem curta com ícone, nos tipos erro, sucesso e informe. Com
        destaque, o fundo fica na cor do tipo; sem destaque, fundo claro com a
        borda na cor do tipo. À direita, um X para fechar ou uma ação em texto.
      </p>

      <div class="guia-estilo-alerta__controles">
        <UiToggle v-model="destaque" texto="Destaque" />
        <fieldset
          class="guia-estilo-alerta__controle"
          data-cy="guia-estilo-alerta-acao"
        >
          <legend>Ação</legend>
          <UiSeletor
            v-for="opcao in ACOES"
            :key="opcao.valor"
            v-model="acao"
            :valor="opcao.valor"
            :texto="opcao.texto"
            name="guia-estilo-alerta-acao"
          />
        </fieldset>
      </div>

      <div class="guia-estilo-alerta__exemplos">
        <figure
          v-for="exemplo in TIPOS"
          :key="exemplo.tipo"
          class="guia-estilo-alerta__exemplo"
          :data-cy="`guia-estilo-alerta-${exemplo.tipo}`"
        >
          <UiAlerta
            :tipo="exemplo.tipo"
            :destaque="destaque"
            :fechavel="acao === 'fechar'"
            :texto-acao="acao === 'texto' ? 'cancelar' : ''"
            @fechar="evento = `fechar (${exemplo.tipo})`"
            @acao="evento = `acao (${exemplo.tipo})`"
          >
            {{ exemplo.texto }}
          </UiAlerta>
          <figcaption>
            <code>tipo="{{ exemplo.tipo }}"</code>
          </figcaption>
        </figure>
      </div>
      <p class="guia-estilo-alerta__evento" data-cy="guia-estilo-alerta-evento">
        Último evento: <code>{{ evento || "nenhum" }}</code>
      </p>

      <pre class="guia-estilo-alerta__trecho"><code>{{ TRECHO }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-alerta__api">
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

    <section class="guia-estilo-alerta__secao">
      <h2>Outros usos</h2>
      <div class="guia-estilo-alerta__exemplos">
        <figure
          class="guia-estilo-alerta__exemplo guia-estilo-alerta__exemplo--largo"
          data-cy="guia-estilo-alerta-fixo"
        >
          <UiAlerta icone="question-circle-fill">
            O ARQUIGRAFIA convida o usuário a registrar impressões sobre fotos
            de arquitetura usando pares de opostos. As respostas geram um
            gráfico com médias e permitem comparar imagens com percepções
            parecidas entre os usuários.
          </UiAlerta>
          <figcaption>
            Caixa informativa fixa, com o ícone trocado
            (<code>icone="question-circle-fill"</code>), como nos binômios.
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-alerta__exemplo guia-estilo-alerta__exemplo--largo"
          data-cy="guia-estilo-alerta-rota"
        >
          <UiAlerta
            tipo="sucesso"
            destaque
            texto-acao="ver decisões"
            :para-acao="{ name: 'guia-estilo-decisoes' }"
          >
            Imagens adicionadas à coleção <em>Arquitetura paulista</em>
          </UiAlerta>
          <figcaption>
            Ação que leva a outra página (<code>paraAcao</code>), como o
            "visualizar" da coleção.
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-alerta__exemplo"
          data-cy="guia-estilo-alerta-compacto"
        >
          <UiAlerta
            class="guia-estilo-alerta__ajustado"
            destaque
            compacto
            fechavel
            icone="arrows-angle-contract"
          >
            Clique fora dos ícones para diminuir o zoom
          </UiAlerta>
          <figcaption>
            <code>compacto</code>: medidas do celular em qualquer tela, como nas
            dicas sobre o mapa. Aqui, com a largura ajustada ao texto.
          </figcaption>
        </figure>
        <figure
          class="guia-estilo-alerta__exemplo"
          data-cy="guia-estilo-alerta-anunciar"
        >
          <UiButton
            :hierarquia="2"
            :destaque="false"
            texto="Simular envio com erro"
            @click="mostrarErro = !mostrarErro"
          />
          <UiAlerta v-if="mostrarErro" tipo="erro" anunciar>
            Dados informados estão incorretos
          </UiAlerta>
          <figcaption>
            <code>anunciar</code>: a mensagem que aparece depois de uma ação é
            lida na hora pelo leitor de tela.
          </figcaption>
        </figure>
      </div>
    </section>

    <section class="guia-estilo-alerta__secao">
      <h2>Medidas</h2>
      <ul>
        <li>
          Desktop: padding de 12px (16px à esquerda), texto de 14px (botão/
          único), ícone de 16px e X de 20px. Uma linha tem 45px de altura.
        </li>
        <li>
          Celular e <code>compacto</code>: padding de 8px em cima e embaixo,
          texto de 12px, ícone de 13px e X de 16px. Uma linha tem 30px, ou 32px
          com o X.
        </li>
        <li>24px entre o ícone, o texto e a ação; raio de 4px.</li>
        <li>
          Sem destaque, a borda fica por dentro: 0,5px em volta e 4px à
          esquerda. O texto começa a 16px da borda de fora, com ou sem destaque.
        </li>
        <li>
          Ação em texto: itálico sublinhado, 12px no desktop e 10px no celular.
        </li>
        <li>
          O alerta ocupa a largura do espaço onde está. Para ajustá-lo ao texto,
          quem usa define a largura (por exemplo,
          <code>width: fit-content</code>).
        </li>
      </ul>
    </section>

    <section class="guia-estilo-alerta__secao">
      <h2>
        Fechar e ação
        <GuiaEstiloSelo tipo="decidido" decisao="dec-28" />
      </h2>
      <p>
        O X e a ação em texto têm área de toque de 24px, sem mudar o desenho. No
        hover, só o cursor muda. O foco é o contorno Laranja_E nos alertas sem
        destaque e Branco nos alertas com destaque, onde o laranja não teria
        contraste. O X se chama "Fechar aviso" para o leitor de tela.
      </p>
    </section>

    <section class="guia-estilo-alerta__secao">
      <h2>Leitor de tela</h2>
      <p>
        Com <code>anunciar</code>, o erro recebe <code>role="alert"</code> e os
        outros tipos, <code>role="status"</code>: o leitor de tela lê a mensagem
        assim que ela aparece. Sem <code>anunciar</code>, o alerta é lido junto
        com o resto da página, como uma caixa informativa.
      </p>
    </section>

    <section class="guia-estilo-alerta__secao" data-cy="guia-estilo-pilha">
      <h2>
        UiPilhaAlertas
        <GuiaEstiloSelo tipo="decidido" decisao="dec-29" />
      </h2>
      <p>
        Alertas flutuantes que somem sozinhos, como os avisos depois de salvar.
        Arquivo: <code>src/components/ui/UiPilhaAlertas.vue</code>. Recebe os
        alertas do <code>useToast</code> como ele os entrega.
      </p>
      <p>
        No desktop, a pilha fica centralizada a 80px do topo, e cada alerta tem
        de 350px a 600px de largura, crescendo com o texto. No celular, fica a
        16px do topo da janela, com 16px nas laterais. São até 3 alertas, o mais
        novo em cima. O tempo para sumir pausa com o mouse e com o foco sobre o
        alerta. O erro é anunciado ao leitor de tela como alert; o sucesso e o
        informe, como status.
      </p>

      <div class="guia-estilo-alerta__controles">
        <UiToggle v-model="destaquePilha" texto="Destaque" />
        <UiButton
          v-for="exemplo in PILHA"
          :key="exemplo.tipo"
          :hierarquia="2"
          :destaque="false"
          :texto="`Mostrar ${exemplo.tipo}`"
          :data-cy="`guia-estilo-pilha-${exemplo.tipo}`"
          @click="toast.show(exemplo.texto, exemplo.type)"
        />
      </div>
      <UiPilhaAlertas
        data-cy="guia-estilo-pilha-alertas"
        :alertas="toast.toasts.value"
        :destaque="destaquePilha"
        @fechar="toast.hide"
        @pausar="toast.pause"
        @retomar="toast.resume"
      />

      <pre
        class="guia-estilo-alerta__trecho"
      ><code>{{ TRECHO_PILHA }}</code></pre>
    </section>

    <section class="guia-estilo-alerta__secao">
      <h2>Ainda não existe</h2>
      <ul>
        <li>
          Tipo aviso: o Figma só tem erro, sucesso e informe.
          <GuiaEstiloSelo tipo="decidido" decisao="dec-15" />
        </li>
        <li>
          Ação em texto nos alertas flutuantes, como o "visualizar" da coleção:
          depende de uma opção nova no <code>useToast</code>, que entra na troca
          geral.
        </li>
        <li>
          Os alertas atuais do site (AppToast, classes alert do Bootstrap e
          caixas informativas) continuam até a troca geral.
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";
import GuiaEstiloSelo from "@/components/guiaEstilo/GuiaEstiloSelo.vue";
import UiAlerta from "@/components/ui/UiAlerta.vue";
import UiButton from "@/components/ui/UiButton.vue";
import UiPilhaAlertas from "@/components/ui/UiPilhaAlertas.vue";
import UiSeletor from "@/components/ui/UiSeletor.vue";
import UiToggle from "@/components/ui/UiToggle.vue";
import { useToast } from "@/composables/useToast";

defineOptions({ name: "GuiaEstiloAlerta" });

const TIPOS = [
  { tipo: "erro", texto: "Dados informados estão incorretos" },
  { tipo: "sucesso", texto: "Dados atualizados com sucesso" },
  { tipo: "informe", texto: "Link copiado para a área de transferência" },
];

const ACOES = [
  { valor: "fechar", texto: "X" },
  { valor: "texto", texto: "Texto" },
  { valor: "nenhuma", texto: "Nenhuma" },
];

const destaque = ref(true);
const acao = ref("fechar");
const evento = ref("");
const mostrarErro = ref(false);

// Tipos do useToast: error, success e neutral (informe).
const PILHA = [
  { tipo: "erro", type: "error", texto: "O arquivo excede o limite de 10 MB." },
  {
    tipo: "sucesso",
    type: "success",
    texto: "Imagem adicionada aos favoritos",
  },
  {
    tipo: "informe",
    type: "neutral",
    texto: "Link copiado para a área de transferência",
  },
];

const toast = useToast();
const destaquePilha = ref(true);

const TRECHO_PILHA = `const toast = useToast();
toast.show("Imagem adicionada aos favoritos", "success");

<UiPilhaAlertas
  :alertas="toast.toasts.value"
  destaque
  @fechar="toast.hide"
  @pausar="toast.pause"
  @retomar="toast.resume"
/>`;

const TRECHO = `<UiAlerta tipo="erro" destaque fechavel anunciar @fechar="fecharAviso">
  Dados informados estão incorretos
</UiAlerta>

<UiAlerta tipo="sucesso" texto-acao="visualizar" :para-acao="rotaDaColecao">
  Imagens adicionadas à coleção <em>{{ nome }}</em>
</UiAlerta>

<UiAlerta icone="question-circle-fill">
  Texto informativo fixo.
</UiAlerta>`;

const API = [
  {
    figma: "tipo=erro / sucesso / informe",
    codigo: 'tipo="erro | sucesso | informe"',
    obs: "Padrão: informe. Cada tipo tem cor e ícone próprios.",
  },
  {
    figma: "destaque=on / off",
    codigo: "destaque",
    obs: "Com destaque, fundo na cor do tipo e conteúdo em Branco.",
  },
  {
    figma: "ação=icone",
    codigo: "fechavel",
    obs: "Mostra o X, que dispara o evento fechar.",
  },
  {
    figma: "ação=texto",
    codigo: 'texto-acao="cancelar"',
    obs: "Dispara o evento acao. Com para-acao, vira um link de rota. Não convive com o X.",
  },
  {
    figma: "ação=off",
    codigo: "(nenhuma das duas)",
    obs: "Só o ícone e o texto.",
  },
  {
    figma: "dispositivo=desktop / mobile",
    codigo: "automático (768px) ou compacto",
    obs: "compacto usa as medidas do celular em qualquer tela.",
  },
  {
    figma: "ícone trocado na instância",
    codigo: 'icone="question-circle-fill"',
    obs: "Nome do Bootstrap Icon, sem bi-.",
  },
  {
    figma: "texto",
    codigo: "slot",
    obs: "Aceita <strong> e <em>, como no nome de uma coleção.",
  },
  {
    figma: "—",
    codigo: "anunciar",
    obs: "Para mensagens que aparecem depois de uma ação (role alert ou status).",
  },
];
</script>

<style scoped>
.guia-estilo-alerta {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-xg);
}

.guia-estilo-alerta__secao {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-m);
}

.guia-estilo-alerta__secao h2,
.guia-estilo-alerta__secao p,
.guia-estilo-alerta__secao ul {
  margin: 0;
}

.guia-estilo-alerta__secao h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
}

.guia-estilo-alerta__controles {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-g);
}

.guia-estilo-alerta__controle {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espaco-m);
  margin: 0;
  padding: 0;
  border: 0;
}

.guia-estilo-alerta__controle legend {
  float: left;
  width: auto;
  margin: 0;
  font-size: var(--p-fs);
}

.guia-estilo-alerta__exemplos {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: var(--espaco-gg);
}

.guia-estilo-alerta__exemplo {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--espaco-pp);
  min-width: 0;
  margin: 0;
}

.guia-estilo-alerta__exemplo--largo {
  grid-column: 1 / -1;
}

.guia-estilo-alerta__exemplo figcaption,
.guia-estilo-alerta__evento {
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-alerta__ajustado {
  width: fit-content;
}

.guia-estilo-alerta__exemplo > .ui-button {
  align-self: flex-start;
}

.guia-estilo-alerta__trecho {
  margin: 0;
  padding: var(--espaco-m);
  background-color: var(--Off_white);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-alerta__api {
  font-size: var(--p-fs);
}
</style>
