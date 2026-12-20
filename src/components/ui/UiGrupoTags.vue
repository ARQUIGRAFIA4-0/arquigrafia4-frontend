<template>
  <!-- role="list": sem marcadores, o Safari deixa de anunciar a lista. -->
  <ul ref="lista" class="ui-grupo-tags" role="list">
    <li
      v-for="(tag, indice) in tags"
      :key="tag.valor ?? tag.texto"
      class="ui-grupo-tags__item"
    >
      <UiTag
        :texto="tag.texto"
        :rotulo="tag.rotulo || ''"
        :estado="tag.estado || estado"
        :contexto="contexto"
        :removivel="removiveis"
        :clicavel="clicaveis"
        @remover="remover(tag, indice)"
        @click="clicaveis && emit('clique', tag)"
      />
    </li>
  </ul>
</template>

<script setup>
import { nextTick, ref } from "vue";
import UiTag from "@/components/ui/UiTag.vue";

defineOptions({ name: "UiGrupoTags" });

const props = defineProps({
  // [{ valor, texto, rotulo?, estado? }]. O estado de cada tag vence o do grupo.
  tags: {
    type: Array,
    default: () => [],
    validator: (lista) => lista.every((tag) => tag && tag.texto),
  },
  estado: {
    type: String,
    default: "disponivel",
  },
  contexto: {
    type: String,
    default: "livre",
  },
  removiveis: {
    type: Boolean,
    default: false,
  },
  clicaveis: {
    type: Boolean,
    default: false,
  },
});

// remover e clique recebem a tag; vazio avisa que, depois de uma remoção, não
// sobrou X para receber o foco, e quem usa o leva a outro lugar.
const emit = defineEmits(["remover", "clique", "vazio"]);

const lista = ref(null);

// Quem usa tira a tag da lista; depois disso, o foco vai para o X da tag que
// ficou no lugar, ou da anterior se era a última (decisão dec-31).
const remover = async (tag, indice) => {
  const antes = props.tags.length;
  emit("remover", tag);
  await nextTick();
  if (props.tags.length >= antes) return;
  const itens = lista.value?.children || [];
  const vizinho = itens[Math.min(indice, itens.length - 1)];
  const botao =
    vizinho?.querySelector(".ui-tag__remover") ||
    lista.value?.querySelector(".ui-tag__remover");
  if (botao) botao.focus();
  else emit("vazio");
};
</script>

<style scoped>
/* Container Tags do LINA. */
.ui-grupo-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--grupo-tags-gap);
  margin: 0;
  padding: 0;
  list-style: none;
}

.ui-grupo-tags__item {
  display: flex;
  max-width: 100%;
}
</style>
