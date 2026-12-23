<template>
  <div class="guia-estilo-acordeon">
    <section class="guia-estilo-acordeon__secao" data-cy="guia-estilo-acordeon">
      <h2>UiAcordeon</h2>
      <p>
        Componentes <strong>Acordeon</strong> e
        <strong>Acordeon_Mobile</strong> do LINA (nós 5267:948 e 5274:1091).
        Arquivos: <code>src/components/ui/UiAcordeon.vue</code> e
        <code>src/components/ui/UiAcordeonItem.vue</code>.
      </p>
      <p>
        Seções que abrem e fecham, como as do vocabulário controlado na página
        Sobre. Vários itens podem ficar abertos ao mesmo tempo, e um item pode
        ter um subnível dentro.
      </p>

      <div data-cy="guia-estilo-acordeon-exemplo">
        <UiAcordeon v-model:abertos="abertos">
          <UiAcordeonItem id="tags">
            <template #titulo>Como incluir <em>tags</em> nas imagens</template>
            <p>
              No envio de imagens, o campo de tags sugere termos do vocabulário
              enquanto você digita. Escolha uma sugestão ou adicione um termo
              novo.
            </p>
            <p>
              <button
                type="button"
                class="guia-estilo-acordeon__link"
                data-cy="guia-estilo-acordeon-link"
                @click="abrirBusca"
              >
                Veja também a navegação por busca
              </button>
            </p>
          </UiAcordeonItem>
          <UiAcordeonItem id="vcaa" titulo="Como usar o VCAA">
            <p>
              Há duas formas de encontrar um termo: pelas hierarquias ou pela
              busca.
            </p>
            <UiAcordeon v-model:abertos="abertosInternos" interno>
              <UiAcordeonItem
                id="hierarquias"
                titulo="Navegação pelas hierarquias"
                :nivel="4"
              >
                <p>Comece por um termo geral e desça até o mais específico.</p>
              </UiAcordeonItem>
              <UiAcordeonItem
                id="busca"
                titulo="Navegação por busca"
                :nivel="4"
              >
                <p>Digite o termo e escolha entre os resultados.</p>
              </UiAcordeonItem>
            </UiAcordeon>
          </UiAcordeonItem>
          <UiAcordeonItem
            id="registro"
            titulo="Elementos que compõem um registro no VCAA"
          >
            <p>
              Cada termo tem uma definição, uma nota de escopo e as relações com
              outros termos.
            </p>
          </UiAcordeonItem>
        </UiAcordeon>
      </div>
      <p class="guia-estilo-acordeon__legenda">
        Abertos:
        <code data-cy="guia-estilo-acordeon-abertos">{{
          abertos.join(", ") || "nenhum"
        }}</code>
        · no subnível:
        <code data-cy="guia-estilo-acordeon-abertos-internos">{{
          abertosInternos.join(", ") || "nenhum"
        }}</code>
      </p>

      <pre class="guia-estilo-acordeon__trecho"><code>{{ TRECHO }}</code></pre>

      <div class="table-responsive">
        <table class="table guia-estilo-acordeon__api">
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
      class="guia-estilo-acordeon__secao"
      data-cy="guia-estilo-acordeon-unico"
    >
      <h2>Um aberto por vez</h2>
      <p>
        Com <code>unico</code>, abrir um item fecha o outro. O Figma mostra
        vários abertos; use só quando a tela pedir.
      </p>
      <UiAcordeon unico>
        <UiAcordeonItem id="um" titulo="Primeiro item">
          <p>Conteúdo do primeiro item.</p>
        </UiAcordeonItem>
        <UiAcordeonItem id="dois" titulo="Segundo item">
          <p>Conteúdo do segundo item.</p>
        </UiAcordeonItem>
      </UiAcordeon>
    </section>

    <section class="guia-estilo-acordeon__secao">
      <h2>Medidas</h2>
      <ul>
        <li>
          Cabeçalho com 72px de altura e linha Cinza_M de 1px em cima; título
          Medium 20px no desktop e 16px no celular, em Preto; chevron de 24px em
          Cinza_M, para baixo fechado e para cima aberto.
        </li>
        <li>
          Conteúdo com 48px de recuo à esquerda e 32px embaixo e entre blocos no
          desktop; sem recuo e com 24px no celular.
        </li>
        <li>
          Subnível: cabeçalho de 64px com título Medium 16px, sem recuo no
          conteúdo.
        </li>
      </ul>
    </section>

    <section class="guia-estilo-acordeon__secao">
      <h2>
        Interação
        <GuiaEstiloSelo tipo="decidido" decisao="dec-38" />
      </h2>
      <p>
        Vários itens podem ficar abertos, como na variante "Expandido" do Figma.
        O cabeçalho é um título com um botão, que anuncia se o item está aberto.
        No hover, o título e o chevron ficam Laranja_E. O chevron gira em 0,2s,
        sem giro com o movimento reduzido. Uma linha fecha a lista também quando
        o último item está aberto.
      </p>
    </section>

    <section class="guia-estilo-acordeon__secao">
      <h2>Ainda não existe</h2>
      <ul>
        <li>
          A página do vocabulário (Sobre) ainda usa o seu acordeon próprio, com
          um aberto por vez; a troca vem depois.
        </li>
        <li>
          Os cartões que expandem (sugestões, paradas de percurso) são de outras
          composições e não usam este componente.
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { ref } from "vue";
import GuiaEstiloSelo from "@/components/guiaEstilo/GuiaEstiloSelo.vue";
import UiAcordeon from "@/components/ui/UiAcordeon.vue";
import UiAcordeonItem from "@/components/ui/UiAcordeonItem.vue";

defineOptions({ name: "GuiaEstiloAcordeon" });

const abertos = ref([]);
const abertosInternos = ref([]);

// Como os links do texto do VCAA: abre o item e o subnível de destino.
const abrirBusca = () => {
  if (!abertos.value.includes("vcaa"))
    abertos.value = [...abertos.value, "vcaa"];
  if (!abertosInternos.value.includes("busca")) {
    abertosInternos.value = [...abertosInternos.value, "busca"];
  }
};

const TRECHO = `<UiAcordeon v-model:abertos="abertos">
  <UiAcordeonItem id="tags">
    <template #titulo>Como incluir <em>tags</em> nas imagens</template>
    <p>…</p>
  </UiAcordeonItem>
  <UiAcordeonItem id="vcaa" titulo="Como usar o VCAA">
    <UiAcordeon interno>
      <UiAcordeonItem id="busca" titulo="Navegação por busca" :nivel="4">…</UiAcordeonItem>
    </UiAcordeon>
  </UiAcordeonItem>
</UiAcordeon>`;

const API = [
  {
    figma: "Acordeon / Acordeon_Mobile",
    codigo: "automático (768px)",
    obs: "Título 20 → 16px; recuo 48 → 0; espaço 32 → 24.",
  },
  {
    figma: 'variante "Expandido"',
    codigo: 'v-model:abertos="[…]"',
    obs: "Ids dos itens abertos; vários ao mesmo tempo. Sem v-model, o acordeon guarda sozinho.",
  },
  {
    figma: "—",
    codigo: "unico",
    obs: "Um aberto por vez.",
  },
  {
    figma: "subnível (Navegação pelas hierarquias…)",
    codigo: "interno",
    obs: "Num UiAcordeon dentro do conteúdo: cabeçalho de 64px, título H3.",
  },
  {
    figma: "texto do cabeçalho",
    codigo: 'titulo="…" ou #titulo',
    obs: "O slot aceita itálico, como em tags no Figma.",
  },
  {
    figma: "—",
    codigo: ':nivel="3"',
    obs: "Nível do título na página (2 a 6); padrão 3.",
  },
];
</script>

<style scoped>
.guia-estilo-acordeon {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-xg);
}

.guia-estilo-acordeon__secao {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-m);
}

.guia-estilo-acordeon__secao > h2,
.guia-estilo-acordeon__secao > p,
.guia-estilo-acordeon__secao > ul,
.guia-estilo-acordeon p {
  margin: 0;
}

.guia-estilo-acordeon__secao > h2 {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-pp);
}

.guia-estilo-acordeon__link {
  padding: 0;
  border: 0;
  background: none;
  color: var(--Laranja_E);
  text-decoration: underline;
}

.guia-estilo-acordeon__legenda {
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-acordeon__trecho {
  margin: 0;
  padding: var(--espaco-m);
  background-color: var(--Off_white);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
}

.guia-estilo-acordeon__api {
  font-size: var(--p-fs);
}
</style>
