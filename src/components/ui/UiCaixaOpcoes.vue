<template>
  <UiListaCampo
    ref="raiz"
    :class="$attrs.class"
    :style="$attrs.style"
    :estado="estadoAtual"
    :aberta="aberta"
    :itens="itens"
    :indice-ativo="indiceAtivo"
    :id-lista="idLista"
    :rotulo-lista="contexto?.idTitulo"
    @escolher="escolher"
    @ativar="ativar"
  >
    <button
      ref="botao"
      v-bind="atributosBotao"
      type="button"
      role="combobox"
      class="ui-caixa-opcoes__botao"
      aria-haspopup="listbox"
      :aria-expanded="String(aberta)"
      :aria-controls="idLista"
      :aria-activedescendant="
        aberta && indiceAtivo >= 0 ? `${idLista}-${indiceAtivo}` : undefined
      "
      @click="alternar"
      @keydown="teclar"
      @blur="fechar"
    >
      <span
        class="ui-caixa-opcoes__valor"
        :class="{ 'ui-caixa-opcoes__valor--vazio': !opcaoEscolhida }"
      >
        {{ opcaoEscolhida?.texto || placeholder }}
      </span>
      <i
        class="bi bi-chevron-down ui-caixa-opcoes__chevron"
        aria-hidden="true"
      />
    </button>
  </UiListaCampo>
</template>

<script>
let contador = 0;
</script>

<script setup>
import {
  computed,
  inject,
  onBeforeUnmount,
  ref,
  useAttrs,
  watch,
  watchEffect,
} from "vue";
import UiListaCampo from "@/components/ui/UiListaCampo.vue";
import { CONTEXTO_CAMPO } from "@/components/ui/contextoCampo";
import { useListaCampo } from "@/composables/useListaCampo";

defineOptions({ name: "UiCaixaOpcoes", inheritAttrs: false });

const props = defineProps({
  // [{ valor, texto, inativo? }]
  opcoes: {
    type: Array,
    required: true,
    validator: (lista) =>
      lista.every((opcao) => opcao && "valor" in opcao && opcao.texto),
  },
  placeholder: {
    type: String,
    default: "Selecione",
  },
  // Sem estado, vale o da entrada de dado em volta (ou "ativo").
  estado: {
    type: String,
    default: undefined,
    validator: (valor) => ["ativo", "erro", "validado"].includes(valor),
  },
});

const modelo = defineModel({ type: [String, Number], default: null });

const attrs = useAttrs();
const contexto = inject(CONTEXTO_CAMPO, null);
const idLista = `ui-caixa-opcoes-lista-${++contador}`;

const raiz = ref(null);
const botao = ref(null);
const aberta = ref(false);

const estadoAtual = computed(
  () => props.estado || contexto?.value.estado || "ativo",
);

const opcaoEscolhida = computed(() =>
  props.opcoes.find((opcao) => opcao.valor === modelo.value),
);

const itens = computed(() =>
  props.opcoes.map((opcao) => ({
    texto: opcao.texto,
    inativo: opcao.inativo,
    selecionado: opcao.valor === modelo.value,
  })),
);

const { indiceAtivo, ativar, mover, primeiro, ultimo, buscarInicial } =
  useListaCampo(itens);

// class e style ficam na raiz; o resto (id, name, disabled, aria-*) vai para o
// botão. Dentro de uma entrada de dado, o nome e a descrição vêm dela.
const atributosBotao = computed(() => {
  const resto = Object.fromEntries(
    Object.entries(attrs).filter(
      ([nome]) => !["class", "style"].includes(nome),
    ),
  );
  const descricao = [resto["aria-describedby"], contexto?.value.idApoio]
    .filter(Boolean)
    .join(" ");
  return {
    id: contexto?.value.id,
    "aria-labelledby": resto["aria-label"]
      ? undefined
      : contexto?.value.idTitulo,
    ...resto,
    "aria-describedby": descricao || undefined,
    "aria-invalid":
      estadoAtual.value === "erro" ? "true" : resto["aria-invalid"],
  };
});

const indiceEscolhido = () =>
  props.opcoes.findIndex((opcao) => opcao.valor === modelo.value);

const abrir = () => {
  aberta.value = true;
  ativar(indiceEscolhido());
};

const fechar = () => {
  aberta.value = false;
};

const escolher = (indice) => {
  const opcao = props.opcoes[indice];
  if (!opcao || opcao.inativo) return;
  modelo.value = opcao.valor;
  fechar();
  botao.value?.focus();
};

// O Safari não dá foco a botões no clique; sem foco, o teclado não funcionaria.
const alternar = () => {
  if (aberta.value) fechar();
  else abrir();
  botao.value?.focus();
};

const ehLetra = (tecla) => tecla.length === 1 && tecla.trim() !== "";

// Padrão combobox de seleção da WAI-ARIA. Enter e espaço são tratados aqui, e
// não pelo clique nativo do botão.
const teclar = (evento) => {
  const { key } = evento;
  if (!aberta.value) {
    if (["ArrowDown", "ArrowUp", "Enter", " ", "Home", "End"].includes(key)) {
      evento.preventDefault();
      abrir();
      if (key === "Home") primeiro();
      else if (key === "End") ultimo();
      else if (indiceAtivo.value < 0) {
        if (key === "ArrowUp") ultimo();
        else primeiro();
      }
    } else if (ehLetra(key)) {
      abrir();
      buscarInicial(key);
    }
    return;
  }
  switch (key) {
    case "ArrowDown":
      evento.preventDefault();
      mover(1);
      break;
    case "ArrowUp":
      evento.preventDefault();
      mover(-1);
      break;
    case "Home":
      evento.preventDefault();
      primeiro();
      break;
    case "End":
      evento.preventDefault();
      ultimo();
      break;
    case "Enter":
    case " ":
      evento.preventDefault();
      if (indiceAtivo.value >= 0) escolher(indiceAtivo.value);
      else fechar();
      break;
    case "Escape":
      // Sem propagar, para não fechar um modal em volta.
      evento.preventDefault();
      evento.stopPropagation();
      fechar();
      break;
    case "Tab":
      fechar();
      break;
    default:
      if (ehLetra(key)) buscarInicial(key);
  }
};

// Clique fora fecha a lista, mesmo sem foco no botão.
const cliqueFora = (evento) => {
  if (!raiz.value?.$el.contains(evento.target)) fechar();
};

watch(aberta, (valor) => {
  if (valor) document.addEventListener("pointerdown", cliqueFora);
  else document.removeEventListener("pointerdown", cliqueFora);
});

onBeforeUnmount(() => document.removeEventListener("pointerdown", cliqueFora));

if (import.meta.env.DEV) {
  watchEffect(() => {
    if (!contexto && !attrs["aria-label"] && !attrs["aria-labelledby"]) {
      console.warn(
        "[UiCaixaOpcoes] Fora de uma entrada de dado, informe um aria-label ou um aria-labelledby.",
      );
    }
  });
}
</script>

<style scoped>
/* caixa_texto com chevron (a caixa de seleção das telas). A lista é a do
   próprio campo (decisões dec-23 e dec-24). */
.ui-caixa-opcoes__botao {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--caixa-texto-gap);
  width: 100%;
  min-width: 0;
  padding: 0 var(--caixa-texto-padding-x);
  border: 0;
  background: none;
  color: inherit;
  font-size: var(--entrada-fs);
  font-weight: var(--entrada-fw);
  line-height: var(--entrada-lh);
  text-align: left;
}

/* O foco é desenhado na moldura (UiListaCampo). */
.ui-caixa-opcoes__botao:focus-visible {
  outline: none;
}

.ui-caixa-opcoes__valor {
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.ui-caixa-opcoes__valor--vazio {
  color: var(--placeholder-color);
  font-size: var(--placeholder-fs);
  font-style: italic;
  font-weight: var(--placeholder-fw);
  line-height: var(--placeholder-lh);
  font-variation-settings: var(--fonte-9pt);
}

.ui-caixa-opcoes__chevron {
  flex: 0 0 auto;
  color: var(--Cinza_E);
  font-size: var(--caixa-texto-icone);
  line-height: 1;
  transition: transform 0.15s ease;
}

.ui-caixa-opcoes__chevron::before {
  display: block;
  vertical-align: top;
}

.ui-caixa-opcoes__botao[aria-expanded="true"] .ui-caixa-opcoes__chevron {
  transform: rotate(180deg);
}

/* Inativo: decisões dec-25 e dec-27. */
.ui-caixa-opcoes__botao:disabled {
  cursor: not-allowed;
}

.ui-caixa-opcoes__botao:disabled .ui-caixa-opcoes__valor,
.ui-caixa-opcoes__botao:disabled .ui-caixa-opcoes__chevron {
  color: var(--Cinza_C);
}

@media (prefers-reduced-motion: reduce) {
  .ui-caixa-opcoes__chevron {
    transition: none;
  }
}
</style>
