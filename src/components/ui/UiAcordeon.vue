<template>
  <div class="ui-acordeon" :class="{ 'ui-acordeon--interno': interno }">
    <slot />
  </div>
</template>

<script setup>
import { computed, provide, ref, watch } from "vue";
import { CONTEXTO_ACORDEON } from "./contextoAcordeon.js";

defineOptions({ name: "UiAcordeon" });

// Ids dos itens abertos. Com v-model, a tela pode abrir um item por um link.
const abertos = defineModel("abertos", { type: Array, default: () => [] });

const props = defineProps({
  // Um aberto por vez; o padrão do Figma é vários (dec-38).
  unico: {
    type: Boolean,
    default: false,
  },
  // Subnível, dentro do conteúdo de outro item: cabeçalho de 64px e título H3.
  interno: {
    type: Boolean,
    default: false,
  },
});

// Até a tela devolver a lista nova pelo v-model, a leitura ainda dá a antiga:
// esta cópia impede que duas aberturas seguidas partam da lista antiga.
const lista = ref([...abertos.value]);
watch(abertos, (valor) => {
  lista.value = [...valor];
});

provide(CONTEXTO_ACORDEON, {
  interno: computed(() => props.interno),
  estaAberto: (id) => lista.value.includes(id),
  alternar: (id) => {
    const atual = lista.value;
    if (atual.includes(id)) {
      lista.value = atual.filter((aberto) => aberto !== id);
    } else {
      lista.value = props.unico ? [id] : [...atual, id];
    }
    abertos.value = lista.value;
  },
});
</script>

<style scoped>
/* Acordeon do LINA: a linha de baixo fecha a lista também com o último item
   aberto (dec-38). No subnível, a lista de cima já faz esse papel. */
.ui-acordeon {
  border-bottom: var(--acordeon-borda) solid var(--Cinza_M);
}

.ui-acordeon--interno {
  border-bottom: 0;
}
</style>
