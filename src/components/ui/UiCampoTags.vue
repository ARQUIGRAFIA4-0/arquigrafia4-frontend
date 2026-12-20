<template>
  <div class="ui-campo-tags" :class="$attrs.class" :style="$attrs.style">
    <UiEntradaDado
      :id="idCampo"
      :titulo="titulo"
      :ajuda="ajuda"
      :apoio="apoio"
      :estado="estado"
    >
      <UiCaixaSugestoes
        v-model="busca"
        v-bind="atributosCaixa"
        :sugestoes="sugestoesVisiveis"
        :texto-adicionar="textoAdicionar"
        @escolher="escolher"
        @adicionar="adicionar"
      />
    </UiEntradaDado>
    <!-- v-show, e não v-if: o grupo continua montado para avisar que ficou
         vazio, e o foco volta ao campo. -->
    <UiGrupoTags
      v-show="modelo.length"
      :tags="modelo"
      estado="selecionado"
      :removiveis="!inativo"
      :aria-labelledby="`${idCampo}-titulo`"
      @remover="remover"
      @vazio="focarCampo"
    />
  </div>
</template>

<script>
let instancias = 0;
</script>

<script setup>
import { computed, useAttrs } from "vue";
import UiCaixaSugestoes from "@/components/ui/UiCaixaSugestoes.vue";
import UiEntradaDado from "@/components/ui/UiEntradaDado.vue";
import UiGrupoTags from "@/components/ui/UiGrupoTags.vue";

defineOptions({ name: "UiCampoTags", inheritAttrs: false });

const props = defineProps({
  titulo: {
    type: String,
    required: true,
  },
  ajuda: {
    type: String,
    default: "",
  },
  apoio: {
    type: String,
    default: "",
  },
  estado: {
    type: String,
    default: "ativo",
  },
  // [{ valor, texto, grupo? }], já filtradas pelo texto digitado por quem usa.
  sugestoes: {
    type: Array,
    default: () => [],
  },
  // Com texto, a lista termina com a ação de adicionar um termo novo.
  textoAdicionar: {
    type: String,
    default: "",
  },
  id: {
    type: String,
    default: undefined,
  },
});

// adicionar recebe o texto de um termo novo, para quem usa criá-lo.
const emit = defineEmits(["adicionar"]);

// As tags escolhidas: [{ valor, texto, novo? }].
const modelo = defineModel({ type: Array, default: () => [] });
// O texto digitado, para quem usa buscar as sugestões.
const busca = defineModel("busca", { type: String, default: "" });

const attrs = useAttrs();
const instancia = ++instancias;
const idCampo = computed(() => props.id || `ui-campo-tags-${instancia}`);

const inativo = computed(
  () => attrs.disabled !== undefined && attrs.disabled !== false,
);

// class e style ficam na raiz; placeholder, disabled e aria-* vão para o campo.
const atributosCaixa = computed(() =>
  Object.fromEntries(
    Object.entries(attrs).filter(
      ([nome]) => !["class", "style"].includes(nome),
    ),
  ),
);

const jaEscolhida = (valor) => modelo.value.some((tag) => tag.valor === valor);

// Uma tag escolhida sai das sugestões (decisão dec-31).
const sugestoesVisiveis = computed(() =>
  props.sugestoes.filter((sugestao) => !jaEscolhida(sugestao.valor)),
);

const escolher = (sugestao) => {
  if (!jaEscolhida(sugestao.valor)) {
    modelo.value = [
      ...modelo.value,
      { valor: sugestao.valor, texto: sugestao.texto },
    ];
  }
  busca.value = "";
};

const adicionar = (texto) => {
  const termo = String(texto || "").trim();
  busca.value = "";
  if (!termo) return;
  const repetida = modelo.value.some(
    (tag) => tag.texto.toLocaleLowerCase() === termo.toLocaleLowerCase(),
  );
  if (repetida) return;
  modelo.value = [...modelo.value, { valor: termo, texto: termo, novo: true }];
  emit("adicionar", termo);
};

const remover = (tag) => {
  modelo.value = modelo.value.filter((item) => item.valor !== tag.valor);
};

// Sem tags com X para receber o foco, ele volta ao campo (decisão dec-31).
const focarCampo = () => {
  document.getElementById(idCampo.value)?.focus();
};
</script>

<style scoped>
/* Composição Tags da página Entrada de dado do LINA. */
.ui-campo-tags {
  display: flex;
  flex-direction: column;
  gap: var(--campo-tags-gap);
  width: 100%;
}
</style>
