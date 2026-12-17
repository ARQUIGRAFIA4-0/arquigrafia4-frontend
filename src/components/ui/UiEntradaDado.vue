<template>
  <div
    class="ui-entrada-dado"
    :class="`ui-entrada-dado--${estado}`"
    :role="grupo ? 'group' : undefined"
    :aria-labelledby="grupo ? idTitulo : undefined"
    :aria-describedby="grupo && temApoio ? idApoio : undefined"
  >
    <div class="ui-entrada-dado__cabecalho">
      <span v-if="grupo" :id="idTitulo" class="ui-entrada-dado__titulo">
        {{ titulo }}
      </span>
      <label v-else :id="idTitulo" :for="id" class="ui-entrada-dado__titulo">
        {{ titulo }}
      </label>
      <button
        v-if="ajuda"
        ref="botaoAjuda"
        type="button"
        class="ui-entrada-dado__ajuda"
        :aria-label="`Ajuda: ${titulo}`"
      >
        <i class="bi bi-question-circle-fill" aria-hidden="true" />
      </button>
    </div>

    <div :class="{ 'ui-entrada-dado__itens': grupo }">
      <slot
        :id="id"
        :id-titulo="idTitulo"
        :id-apoio="temApoio ? idApoio : undefined"
        :estado="estado"
      />
    </div>

    <p v-if="temApoio" :id="idApoio" class="ui-entrada-dado__apoio">
      {{ apoio }}
      <span
        v-if="contagem"
        class="ui-entrada-dado__contador"
        :class="{
          'ui-entrada-dado__contador--excedido':
            contagem.atual > contagem.limite,
        }"
      >
        {{ numero(contagem.atual) }} / {{ numero(contagem.limite) }} caracteres
      </span>
    </p>

    <UiToggle
      v-if="publico !== undefined"
      v-model="publico"
      :texto="textoPublico"
      texto-antes
      class="ui-entrada-dado__publico"
    />
  </div>
</template>

<script>
let instancias = 0;
</script>

<script setup>
import {
  computed,
  nextTick,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  shallowRef,
  watch,
} from "vue";
import { Popover } from "bootstrap";
import UiToggle from "@/components/ui/UiToggle.vue";
import { CONTEXTO_CAMPO } from "@/components/ui/contextoCampo";

defineOptions({ name: "UiEntradaDado" });

const props = defineProps({
  titulo: {
    type: String,
    required: true,
  },
  // Texto do popover do ícone de ajuda.
  ajuda: {
    type: String,
    default: "",
  },
  // Texto de apoio, abaixo do campo; a cor acompanha o estado.
  apoio: {
    type: String,
    default: "",
  },
  estado: {
    type: String,
    default: "ativo",
    validator: (valor) => ["ativo", "erro", "validado"].includes(valor),
  },
  // Rádios ou checkboxes lado a lado (Campo=itens no Figma).
  grupo: {
    type: Boolean,
    default: false,
  },
  id: {
    type: String,
    default: undefined,
  },
  textoPublico: {
    type: String,
    default: "Exibir informação em meu perfil público.",
  },
});

// A linha com toggle aparece quando v-model:publico recebe um booleano.
const publico = defineModel("publico", { type: Boolean, default: undefined });

const instancia = ++instancias;
const id = computed(() => props.id || `ui-entrada-dado-${instancia}`);
const idTitulo = computed(() => `${id.value}-titulo`);
const idApoio = computed(() => `${id.value}-apoio`);

// O campo com contador informa uma função que devolve { atual, limite }.
const fonteContagem = shallowRef(null);
const contagem = computed(() => fonteContagem.value?.() || null);
const temApoio = computed(() => Boolean(props.apoio || contagem.value));
const numero = (valor) => valor.toLocaleString("pt-BR");

provide(
  CONTEXTO_CAMPO,
  computed(() => ({
    id: id.value,
    idTitulo: idTitulo.value,
    idApoio: temApoio.value ? idApoio.value : undefined,
    estado: props.estado,
    informarContagem: (fonte) => {
      fonteContagem.value = fonte;
    },
  })),
);

const botaoAjuda = ref(null);
let popover = null;

const montarPopover = () => {
  popover?.dispose();
  popover = null;
  if (botaoAjuda.value && props.ajuda) {
    popover = new Popover(botaoAjuda.value, {
      trigger: "hover focus",
      placement: "top",
      container: "body",
      content: props.ajuda,
    });
  }
};

onMounted(montarPopover);
watch(
  () => props.ajuda,
  () => nextTick(montarPopover),
);
onBeforeUnmount(() => popover?.dispose());
</script>

<style scoped>
/* entrada_dado do LINA. Validado: decisão dec-13. */
.ui-entrada-dado {
  display: flex;
  flex-direction: column;
  width: 100%;
}

.ui-entrada-dado__cabecalho {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--entrada-dado-titulo-gap);
  padding: var(--entrada-dado-titulo-padding-y) var(--espaco-p)
    var(--entrada-dado-titulo-padding-y) 0;
}

.ui-entrada-dado__titulo {
  margin: 0;
  color: var(--h3-color);
  font-size: var(--h3-fs);
  font-weight: var(--h3-fw);
  line-height: var(--h3-lh);
}

/* O ícone tem 10 ou 12px; o botão em volta dá 24px de toque sem mudar o
   alinhamento. */
.ui-entrada-dado__ajuda {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: var(--espaco-g);
  height: var(--espaco-g);
  margin: calc((var(--entrada-dado-ajuda) - var(--espaco-g)) / 2);
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: var(--Cinza_E);
  line-height: 1;
}

.ui-entrada-dado__ajuda .bi {
  font-size: var(--entrada-dado-ajuda);
}

.ui-entrada-dado__ajuda .bi::before {
  display: block;
  vertical-align: top;
}

.ui-entrada-dado__ajuda:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: calc(-1 * var(--foco-largura));
}

.ui-entrada-dado__itens {
  display: flex;
  flex-wrap: wrap;
  gap: var(--espaco-ppp);
}

.ui-entrada-dado__itens > :slotted(*) {
  padding: var(--espaco-pp) var(--espaco-ppp) var(--espaco-ppp);
}

.ui-entrada-dado__apoio {
  margin: 0;
  padding: var(--espaco-ppp) 0;
  color: var(--Cinza_E);
  font-size: var(--rotulo-fs);
  font-weight: var(--rotulo-fw);
  line-height: var(--rotulo-lh);
  font-variation-settings: var(--fonte-9pt);
  text-align: right;
}

.ui-entrada-dado--erro .ui-entrada-dado__apoio {
  color: var(--Negativo_E);
}

/* Linha própria: com texto de apoio ao lado, a contagem crescendo empurraria
   parte dele para a linha de baixo enquanto se digita (decisão dec-26). */
.ui-entrada-dado__contador {
  display: block;
  white-space: nowrap;
}

/* Acima do limite (dados antigos, já que o campo não deixa digitar além),
   como o erro (decisão dec-26). */
.ui-entrada-dado__contador--excedido {
  color: var(--Negativo_E);
}

.ui-entrada-dado--validado .ui-entrada-dado__apoio {
  color: var(--Positivo_E);
}

.ui-entrada-dado__publico {
  padding: var(--entrada-dado-linha-padding-topo) var(--espaco-ppp)
    var(--espaco-ppp);
}
</style>
