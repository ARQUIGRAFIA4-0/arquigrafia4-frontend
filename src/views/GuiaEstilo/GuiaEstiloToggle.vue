<template>
  <div class="guia-estilo-toggle">
    <section class="guia-estilo-toggle__secao" data-cy="guia-estilo-toggle">
      <h2>UiToggle</h2>
      <p>
        Componente <strong>toggle</strong> do LINA (nó 2023:1136). Arquivo:
        <code>src/components/ui/UiToggle.vue</code>.
      </p>
      <p>
        Liga e desliga uma opção, com efeito imediato. Pode ter um texto ao lado
        (<code>texto</code>). Clicar no texto também liga e desliga, e o espaço
        do teclado também.
      </p>

      <UiToggle
        v-model="exibir"
        texto="Exibir informação em meu perfil"
        data-cy="guia-estilo-toggle-exemplo"
      />
      <p class="guia-estilo-toggle__valor" data-cy="guia-estilo-toggle-valor">
        v-model: <code>{{ exibir }}</code>
      </p>
      <pre class="guia-estilo-toggle__trecho"><code>{{ TRECHO }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-toggle__api">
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
      class="guia-estilo-toggle__secao"
      data-cy="guia-estilo-toggle-estados"
    >
      <h2>Estados</h2>
      <div class="guia-estilo-toggle__grade">
        <figure
          v-for="estado in ESTADOS"
          :key="estado.id"
          class="guia-estilo-toggle__exemplo"
          :data-cy="`guia-estilo-toggle-${estado.id}`"
        >
          <UiToggle
            v-model="ligados[estado.id]"
            :texto="estado.texto"
            :aria-label="estado.texto ? undefined : 'Rótulo'"
            :disabled="estado.inativo"
          />
          <figcaption>
            <span class="guia-estilo-toggle__figma">{{ estado.figma }}</span>
            <code>{{ estado.trecho }}</code>
          </figcaption>
        </figure>
      </div>
      <p class="guia-estilo-toggle__nota">
        <GuiaEstiloSelo tipo="decidido" decisao="dec-19" />
        O Figma não tem o inativo. Aqui, o trilho e o texto ficam em Cinza_C, e
        a posição da bolinha continua mostrando se está ligado. O cursor vira o
        de bloqueio.
        <GuiaEstiloSelo tipo="decidido" decisao="dec-27" />
      </p>
    </section>

    <section class="guia-estilo-toggle__secao">
      <h2>
        Sempre azul
        <GuiaEstiloSelo tipo="decidido" decisao="dec-17" />
      </h2>
      <p>
        Nas telas do Interfaces, quase todos os toggles têm 28×16 e ficam azuis
        quando ligados, com texto de 12px a 10px. Uma versão maior (37×22) e
        laranja aparece numa única opção da tela de Percursos. Ela foi tratada
        como inconsistência do arquivo: aqui, todo toggle é azul, com ou sem
        texto.
      </p>
    </section>

    <section class="guia-estilo-toggle__secao">
      <h2>Medidas</h2>
      <ul>
        <li>
          28×16: trilho de 28×14, todo arredondado, em Cinza_M (desligado) ou
          Azul_M (ligado).
        </li>
        <li>Bolinha de 12px em Branco, a 1px da borda do trilho.</li>
        <li>
          Texto no estilo rótulo (12px no desktop, 10px no mobile), em Cinza_E,
          a 10px do trilho.
          <GuiaEstiloSelo tipo="decidido" decisao="dec-18" />
        </li>
        <li>
          A bolinha desliza em 0,15s; sem animação para quem pede menos
          movimento no sistema.
        </li>
      </ul>
    </section>

    <section class="guia-estilo-toggle__secao">
      <h2>Hover <GuiaEstiloSelo tipo="decidido" decisao="dec-20" /></h2>
      <p>Só o cursor muda, no trilho e no texto.</p>
    </section>

    <section class="guia-estilo-toggle__secao">
      <h2>Foco</h2>
      <p>
        Segue o
        <RouterLink :to="{ name: 'guia-estilo-tokens' }"
          >padrão de foco</RouterLink
        >
        do Design System, desenhado em volta do trilho. Use Tab e espaço nos
        exemplos acima para conferir.
      </p>
    </section>

    <section class="guia-estilo-toggle__secao">
      <h2>Ainda não existe</h2>
      <ul>
        <li>
          A linha "Exibir informação em meu perfil" dentro do campo de
          formulário (entrada_dado). Entra na etapa Entrada de dado.
        </li>
        <li>
          Os toggles atuais do site (form-switch do Bootstrap, em Laranja_E)
          ainda não usam este componente; a troca vem depois.
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";
import GuiaEstiloSelo from "@/components/guiaEstilo/GuiaEstiloSelo.vue";
import UiToggle from "@/components/ui/UiToggle.vue";

defineOptions({ name: "GuiaEstiloToggle" });

const exibir = ref(true);

const TRECHO = `<UiToggle v-model="exibir" texto="Exibir informação em meu perfil" />

<!-- Sem texto: informe um aria-label, ou um id ligado a um <label>. -->
<UiToggle v-model="exibir" aria-label="Exibir informação em meu perfil" />`;

const ESTADOS = [
  {
    id: "ligado",
    figma: "status=on",
    ligado: true,
    texto: "",
    trecho: '<UiToggle v-model="ligado" aria-label="…" />',
  },
  {
    id: "desligado",
    figma: "status=off",
    ligado: false,
    texto: "",
    trecho: "(quando o v-model é false)",
  },
  {
    id: "texto",
    figma: "toggle + texto (telas)",
    ligado: true,
    texto: "Rótulo",
    trecho: '<UiToggle v-model="ligado" texto="Rótulo" />',
  },
  {
    id: "inativo",
    figma: "— (inativo, desligado)",
    ligado: false,
    texto: "Rótulo",
    inativo: true,
    trecho: "<UiToggle … disabled />",
  },
  {
    id: "inativo-ligado",
    figma: "— (inativo, ligado)",
    ligado: true,
    texto: "Rótulo",
    inativo: true,
    trecho: "<UiToggle … disabled />",
  },
];

// Cada exemplo tem o seu v-model, para continuar interativo.
const ligados = ref(Object.fromEntries(ESTADOS.map((e) => [e.id, e.ligado])));

const API = [
  {
    figma: "status on / off",
    codigo: 'v-model="variavel"',
    obs: 'true = ligado. O input tem role="switch".',
  },
  {
    figma: "— (texto das telas)",
    codigo: 'texto="Rótulo"',
    obs: "Opcional. Sem texto, informe um aria-label ou um id ligado a um <label>.",
  },
  {
    figma: "— (inativo)",
    codigo: "disabled",
    obs: "Atributo nativo do HTML. Trilho e texto em Cinza_C.",
  },
  {
    figma: "—",
    codigo: 'name="..." id="..."',
    obs: "Vão para o input, como aria-*. class e style ficam na raiz.",
  },
];
</script>

<style scoped>
.guia-estilo-toggle {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-xg);
}

.guia-estilo-toggle__secao {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--espaco-m);
}

.guia-estilo-toggle__secao > .table-responsive,
.guia-estilo-toggle__trecho {
  align-self: stretch;
}

.guia-estilo-toggle__secao h2,
.guia-estilo-toggle__secao p,
.guia-estilo-toggle__secao ul {
  margin: 0;
}

.guia-estilo-toggle__secao h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
}

.guia-estilo-toggle__valor,
.guia-estilo-toggle__nota {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
  color: var(--Cinza_E);
  font-size: var(--rotulo-fs);
}

.guia-estilo-toggle__grade {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
  gap: var(--espaco-g);
  align-self: stretch;
}

.guia-estilo-toggle__exemplo {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--espaco-pp);
  margin: 0;
}

.guia-estilo-toggle__exemplo figcaption {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-ppp);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-toggle__figma {
  color: var(--Cinza_M);
}

.guia-estilo-toggle__trecho {
  margin: 0;
  padding: var(--espaco-m);
  background-color: var(--Off_white);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-toggle__api {
  font-size: var(--p-fs);
}
</style>
