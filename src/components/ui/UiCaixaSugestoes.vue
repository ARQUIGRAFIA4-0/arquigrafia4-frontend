<template>
  <UiListaCampo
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
    <input
      v-model="modelo"
      v-bind="atributosEntrada"
      class="ui-caixa-sugestoes__entrada"
      role="combobox"
      aria-autocomplete="list"
      :aria-expanded="String(aberta)"
      :aria-controls="idLista"
      :aria-activedescendant="
        aberta && indiceAtivo >= 0 ? `${idLista}-${indiceAtivo}` : undefined
      "
      @focus="focado = true"
      @blur="focado = false"
      @input="dispensada = false"
      @keydown="teclar"
    />
  </UiListaCampo>
</template>

<script>
let contador = 0;
</script>

<script setup>
import { computed, inject, ref, useAttrs, watch, watchEffect } from "vue";
import UiListaCampo from "@/components/ui/UiListaCampo.vue";
import { CONTEXTO_CAMPO } from "@/components/ui/contextoCampo";
import { useListaCampo } from "@/composables/useListaCampo";

defineOptions({ name: "UiCaixaSugestoes", inheritAttrs: false });

const props = defineProps({
  // [{ valor, texto, grupo? }], já filtradas por quem usa. Sugestões seguidas
  // com o mesmo grupo ficam sob um subtítulo.
  sugestoes: {
    type: Array,
    default: () => [],
    validator: (lista) =>
      lista.every(
        (sugestao) => sugestao && "valor" in sugestao && sugestao.texto,
      ),
  },
  // Com texto, a lista termina com a ação de adicionar o que foi digitado,
  // como "Adicionar termo".
  textoAdicionar: {
    type: String,
    default: "",
  },
  // Sem estado, vale o da entrada de dado em volta (ou "ativo").
  estado: {
    type: String,
    default: undefined,
    validator: (valor) => ["ativo", "erro", "validado"].includes(valor),
  },
});

const emit = defineEmits(["escolher", "adicionar"]);

const modelo = defineModel({ type: String, default: "" });

const attrs = useAttrs();
const contexto = inject(CONTEXTO_CAMPO, null);
const idLista = `ui-caixa-sugestoes-lista-${++contador}`;

const focado = ref(false);
// Esc ou uma escolha fecham a lista até a próxima digitação.
const dispensada = ref(false);

const estadoAtual = computed(
  () => props.estado || contexto?.value.estado || "ativo",
);

const termo = computed(() => String(modelo.value ?? "").trim());
const temAdicionar = computed(() =>
  Boolean(props.textoAdicionar && termo.value),
);

const itens = computed(() => [
  ...props.sugestoes.map((sugestao) => ({
    texto: sugestao.texto,
    grupo: sugestao.grupo,
  })),
  ...(temAdicionar.value
    ? [
        {
          texto: props.textoAdicionar,
          realce: termo.value,
          icone: "plus",
          separado: true,
        },
      ]
    : []),
]);

const aberta = computed(
  () => focado.value && !dispensada.value && itens.value.length > 0,
);

const { indiceAtivo, ativar, mover } = useListaCampo(itens);

// Nada fica destacado enquanto se digita: Enter só escolhe depois das setas.
watch(modelo, () => ativar(-1));

// class e style ficam na raiz; o resto (id, name, placeholder, disabled,
// aria-*) vai para o input. Dentro de uma entrada de dado, o id e a descrição
// vêm dela.
const atributosEntrada = computed(() => {
  const resto = Object.fromEntries(
    Object.entries(attrs).filter(
      ([nome]) => !["class", "style"].includes(nome),
    ),
  );
  const descricao = [resto["aria-describedby"], contexto?.value.idApoio]
    .filter(Boolean)
    .join(" ");
  return {
    type: "text",
    autocomplete: "off",
    id: contexto?.value.id,
    ...resto,
    "aria-describedby": descricao || undefined,
    "aria-invalid":
      estadoAtual.value === "erro" ? "true" : resto["aria-invalid"],
  };
});

const escolher = (indice) => {
  if (indice < 0) return;
  if (indice >= props.sugestoes.length) emit("adicionar", termo.value);
  else emit("escolher", props.sugestoes[indice]);
  dispensada.value = true;
};

// Padrão combobox com lista da WAI-ARIA: o foco fica no input.
const teclar = (evento) => {
  switch (evento.key) {
    case "ArrowDown":
      evento.preventDefault();
      dispensada.value = false;
      mover(1);
      break;
    case "ArrowUp":
      evento.preventDefault();
      mover(-1);
      break;
    case "Enter":
      if (aberta.value && indiceAtivo.value >= 0) {
        evento.preventDefault();
        escolher(indiceAtivo.value);
      }
      break;
    case "Escape":
      if (aberta.value) {
        // Sem propagar, para não fechar um modal em volta.
        evento.preventDefault();
        evento.stopPropagation();
        dispensada.value = true;
      }
      break;
    default:
  }
};

if (import.meta.env.DEV) {
  watchEffect(() => {
    if (!contexto && !attrs["aria-label"] && !attrs["aria-labelledby"]) {
      console.warn(
        "[UiCaixaSugestoes] Fora de uma entrada de dado, informe um aria-label ou um aria-labelledby.",
      );
    }
  });
}
</script>

<style scoped>
/* caixa_texto com auto-complete (seleção e adição no Figma). A lista e o
   destaque seguem as decisões dec-23 e dec-24. */
.ui-caixa-sugestoes__entrada {
  width: 100%;
  min-width: 0;
  padding: 0 var(--caixa-texto-padding-x);
  border: 0;
  background: transparent;
  color: inherit;
  font-size: var(--entrada-fs);
  font-weight: var(--entrada-fw);
  line-height: var(--entrada-lh);
}

/* O foco é desenhado na moldura (UiListaCampo). */
.ui-caixa-sugestoes__entrada:focus-visible {
  outline: none;
}

.ui-caixa-sugestoes__entrada::placeholder {
  font-variation-settings: var(--fonte-9pt);
}

.ui-caixa-sugestoes__entrada:disabled {
  -webkit-text-fill-color: currentColor;
  opacity: 1;
  cursor: not-allowed;
}

.ui-caixa-sugestoes__entrada:disabled::placeholder {
  color: var(--Cinza_C);
}
</style>
