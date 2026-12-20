<template>
  <component
    :is="elemento"
    class="ui-tag"
    :class="[
      `ui-tag--${estado}`,
      `ui-tag--${contexto}`,
      { 'ui-tag--interativa': elemento !== 'span' },
    ]"
    v-bind="atributosRaiz"
  >
    <!-- Um span por parte: entre elementos, a quebra de linha não vira espaço,
         e o espaço do rótulo é só a margem de 5px. -->
    <span class="ui-tag__texto">
      <span v-if="rotulo" class="ui-tag__rotulo">{{ rotulo }}</span>
      <span>{{ texto }}</span>
    </span>
    <button
      v-if="mostrarRemover"
      type="button"
      class="ui-tag__remover"
      :aria-label="nomeRemover"
      @click="emit('remover')"
    >
      <i class="bi bi-x" aria-hidden="true" />
    </button>
  </component>
</template>

<script setup>
import { computed, watchEffect } from "vue";
import { RouterLink } from "vue-router";

defineOptions({ name: "UiTag" });

const props = defineProps({
  texto: {
    type: String,
    required: true,
  },
  // Prefixo no mesmo estilo, como "Autoria:".
  rotulo: {
    type: String,
    default: "",
  },
  estado: {
    type: String,
    default: "disponivel",
    validator: (valor) =>
      ["disponivel", "selecionado", "indisponivel"].includes(valor),
  },
  contexto: {
    type: String,
    default: "livre",
    validator: (valor) => ["livre", "card"].includes(valor),
  },
  // Mostra o X, que dispara `remover`. O X é o único botão da tag.
  removivel: {
    type: Boolean,
    default: false,
  },
  // A tag inteira vira um botão; o @click de quem usa vai para ele.
  clicavel: {
    type: Boolean,
    default: false,
  },
  // A tag inteira vira um link de rota.
  para: {
    type: [String, Object],
    default: undefined,
  },
});

const emit = defineEmits(["remover"]);

const indisponivel = computed(() => props.estado === "indisponivel");

const elemento = computed(() => {
  if (props.removivel) return "span";
  if (props.para && !indisponivel.value) return RouterLink;
  if (props.clicavel) return "button";
  return "span";
});

const atributosRaiz = computed(() => {
  if (elemento.value === "button") {
    return { type: "button", disabled: indisponivel.value || undefined };
  }
  if (elemento.value === RouterLink) return { to: props.para };
  return {};
});

// No Figma, o X só existe na tag livre disponível ou selecionada.
const mostrarRemover = computed(
  () => props.removivel && !indisponivel.value && props.contexto === "livre",
);

const nomeRemover = computed(
  () => `Remover ${[props.rotulo, props.texto].filter(Boolean).join(" ")}`,
);

if (import.meta.env.DEV) {
  watchEffect(() => {
    if (props.removivel && (props.clicavel || props.para)) {
      console.warn(
        "[UiTag] Tag removível não pode ser clicável: o X é o único botão.",
      );
    }
    if (props.removivel && (indisponivel.value || props.contexto === "card")) {
      console.warn(
        "[UiTag] O X só existe na tag livre disponível ou selecionada.",
      );
    }
  });
}
</script>

<style scoped>
/* Tag do LINA. Interação: decisão dec-30. */
.ui-tag {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  gap: var(--tag-gap);
  box-sizing: border-box;
  max-width: 100%;
  height: var(--tag-altura);
  margin: 0;
  /* A borda entra no padding, para o texto ficar a 12px da borda de fora. */
  padding: 0 calc(var(--tag-padding-x) - var(--tag-borda));
  border: var(--tag-borda) solid var(--Cinza_E);
  border-radius: var(--tag-raio);
  background: none;
  color: var(--Cinza_E);
  font-size: var(--rotulo-fs);
  font-weight: var(--rotulo-fw);
  line-height: var(--rotulo-lh);
  font-variation-settings: var(--fonte-9pt);
  text-decoration: none;
  vertical-align: middle;
}

.ui-tag--selecionado {
  border-color: var(--Laranja_E);
  background-color: var(--Laranja_E);
  color: var(--Branco);
}

.ui-tag--indisponivel {
  border-color: var(--Cinza_C);
  background-color: var(--Off_white);
  color: var(--Cinza_C);
}

.ui-tag--card {
  height: var(--tag-altura-card);
  padding: 0 calc(var(--tag-padding-x-card) - var(--tag-borda));
}

.ui-tag--card.ui-tag--disponivel {
  border-color: var(--Cinza_M);
  color: var(--Cinza_M);
}

.ui-tag__texto {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.ui-tag__rotulo {
  margin-right: var(--tag-rotulo-gap);
}

/* Clicável sem destaque: hover em Laranja_E, como os itens pequenos. */
.ui-tag--interativa.ui-tag--disponivel:hover {
  border-color: var(--Laranja_E);
  color: var(--Laranja_E);
}

.ui-tag--interativa:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

.ui-tag--interativa:disabled {
  cursor: not-allowed;
}

/* O X tem 24px de toque; a margem negativa mantém o tamanho do desenho. */
.ui-tag__remover {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: var(--espaco-g);
  height: var(--espaco-g);
  margin: calc((var(--tag-remover) - var(--espaco-g)) / 2);
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  line-height: 1;
}

.ui-tag__remover .bi {
  font-size: var(--tag-remover);
}

.ui-tag__remover .bi::before {
  display: block;
  vertical-align: top;
}

.ui-tag__remover:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: calc(-1 * var(--foco-largura));
}

/* Sobre o Laranja_E, o contorno laranja não aparece. */
.ui-tag--selecionado .ui-tag__remover:focus-visible {
  outline-color: var(--Branco);
}
</style>
