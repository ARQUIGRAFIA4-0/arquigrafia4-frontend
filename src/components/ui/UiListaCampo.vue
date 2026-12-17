<template>
  <div class="ui-lista-campo">
    <!-- A moldura cresce para baixo quando a lista abre, por cima do que vem
         depois, como no auto-complete da caixa_texto. -->
    <div
      class="ui-lista-campo__moldura"
      :class="[
        `ui-lista-campo__moldura--${estado}`,
        { 'ui-lista-campo__moldura--aberta': aberta },
      ]"
    >
      <slot />
      <div v-show="aberta" class="ui-lista-campo__painel">
        <div
          :id="idLista"
          ref="lista"
          role="listbox"
          class="ui-lista-campo__lista"
          :aria-labelledby="rotuloLista"
          @mousedown.prevent
        >
          <ul
            v-for="secao in secoes"
            :key="secao.chave"
            class="ui-lista-campo__secao"
            :role="secao.titulo ? 'group' : 'presentation'"
            :aria-labelledby="secao.titulo ? secao.idTitulo : undefined"
          >
            <li
              v-if="secao.titulo"
              :id="secao.idTitulo"
              role="presentation"
              class="ui-lista-campo__grupo"
            >
              {{ secao.titulo }}
            </li>
            <li
              v-for="item in secao.itens"
              :id="`${idLista}-${item.indice}`"
              :key="item.indice"
              role="option"
              class="ui-lista-campo__item"
              :class="{
                'ui-lista-campo__item--ativo': item.indice === indiceAtivo,
              }"
              :aria-selected="String(Boolean(item.selecionado))"
              :aria-disabled="item.inativo ? 'true' : undefined"
              @mousemove="emit('ativar', item.indice)"
              @click="item.inativo || emit('escolher', item.indice)"
            >
              <i
                v-if="item.icone"
                :class="['bi', `bi-${item.icone}`, 'ui-lista-campo__icone']"
                aria-hidden="true"
              />
              <span>
                {{ item.texto }}
                <strong v-if="item.realce">{{ item.realce }}</strong>
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, ref, watch } from "vue";

defineOptions({ name: "UiListaCampo" });

const props = defineProps({
  estado: {
    type: String,
    default: "ativo",
  },
  aberta: {
    type: Boolean,
    default: false,
  },
  // [{ texto, grupo?, inativo?, selecionado?, icone?, realce?, separado? }].
  // Itens seguidos com o mesmo grupo ficam sob um subtítulo; separado abre um
  // bloco à parte, como a ação de adicionar.
  itens: {
    type: Array,
    default: () => [],
  },
  indiceAtivo: {
    type: Number,
    default: -1,
  },
  idLista: {
    type: String,
    required: true,
  },
  rotuloLista: {
    type: String,
    default: undefined,
  },
});

const emit = defineEmits(["escolher", "ativar"]);

const lista = ref(null);

const secoes = computed(() => {
  const resultado = [];
  props.itens.forEach((item, indice) => {
    const anterior = resultado[resultado.length - 1];
    const mesmoBloco =
      anterior &&
      !item.separado &&
      !anterior.separado &&
      anterior.titulo === (item.grupo || "");
    if (mesmoBloco) {
      anterior.itens.push({ ...item, indice });
    } else {
      resultado.push({
        chave: indice,
        titulo: item.grupo || "",
        idTitulo: `${props.idLista}-grupo-${indice}`,
        separado: Boolean(item.separado),
        itens: [{ ...item, indice }],
      });
    }
  });
  return resultado;
});

// O item ativo continua visível quando a lista rola.
watch(
  () => props.indiceAtivo,
  async (indice) => {
    if (indice < 0) return;
    await nextTick();
    lista.value
      ?.querySelector(`[id="${props.idLista}-${indice}"]`)
      ?.scrollIntoView({ block: "nearest" });
  },
);
</script>

<style scoped>
/* Lista aberta dos campos: o auto-complete da caixa_texto do LINA (decisões
   dec-23 e dec-24). A borda e os estados são os da caixa de texto. */
.ui-lista-campo {
  position: relative;
  width: 100%;
  height: var(--control-height-mobile);
}

.ui-lista-campo__moldura {
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  border: var(--caixa-texto-borda) solid var(--Preto);
  border-radius: var(--caixa-texto-raio);
  background-color: var(--Off_white);
  color: var(--Cinza_M);
}

.ui-lista-campo__moldura--aberta {
  z-index: var(--bs-dropdown-zindex, 1000);
}

.ui-lista-campo__moldura--erro {
  border-color: var(--Negativo_E);
}

.ui-lista-campo__moldura--validado {
  border-color: var(--Positivo_M);
}

.ui-lista-campo__moldura:has(:focus-visible) {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

.ui-lista-campo__moldura:has(:disabled) {
  border-color: var(--Cinza_C);
  color: var(--Cinza_C);
}

/* O campo (botão ou input) ocupa a altura de uma linha. */
.ui-lista-campo__moldura > :slotted(*) {
  flex: 0 0 auto;
  height: calc(var(--control-height-mobile) - 2 * var(--caixa-texto-borda));
}

/* A linha Cinza_M separa o campo da lista e não rola com ela. */
.ui-lista-campo__painel {
  padding: 0 var(--caixa-texto-padding-x) var(--caixa-texto-padding-y);
}

.ui-lista-campo__painel::before {
  content: "";
  display: block;
  border-top: 1px solid var(--Cinza_M);
}

.ui-lista-campo__lista {
  max-height: var(--lista-campo-altura-max);
  overflow-y: auto;
}

.ui-lista-campo__secao {
  margin: 0;
  padding: var(--espaco-pp) 0 0;
  list-style: none;
}

.ui-lista-campo__grupo {
  color: var(--Cinza_M);
  font-size: var(--lista-campo-grupo-fs);
  font-weight: 700;
  line-height: 16px;
  font-variation-settings: var(--fonte-9pt);
}

.ui-lista-campo__item {
  display: flex;
  align-items: center;
  gap: var(--espaco-ppp);
  min-height: var(--lista-campo-item-altura);
  color: var(--Cinza_M);
  font-size: var(--lista-campo-item-fs);
  line-height: 115%;
  font-variation-settings: var(--fonte-9pt);
  cursor: pointer;
}

.ui-lista-campo__item--ativo {
  background-color: var(--Laranja_C);
  color: var(--Cinza_E);
}

/* Inativo como o item de menu (decisões dec-19 e dec-27). */
.ui-lista-campo__item[aria-disabled="true"] {
  color: var(--Cinza_C);
  cursor: not-allowed;
}

.ui-lista-campo__icone {
  font-size: var(--lista-campo-icone);
  line-height: 1;
}

@media (min-width: 768px) {
  .ui-lista-campo {
    height: var(--control-height-desk);
  }

  .ui-lista-campo__moldura > :slotted(*) {
    height: calc(var(--control-height-desk) - 2 * var(--caixa-texto-borda));
  }
}
</style>
