<template>
  <button
    type="button"
    class="ui-thumbnail"
    :class="[
      `ui-thumbnail--${status}`,
      marca && `ui-thumbnail--${marca}`,
      { 'ui-thumbnail--sem-imagem': semImagem },
    ]"
    :aria-label="rotulo"
    :aria-current="status === 'selecionado' ? 'true' : undefined"
    :disabled="status === 'inativo' || undefined"
  >
    <i
      v-if="status === 'adicionar'"
      class="bi bi-plus-circle-fill ui-thumbnail__icone"
      aria-hidden="true"
    />
    <template v-else>
      <img
        v-if="!semImagem"
        :src="src"
        alt=""
        class="ui-thumbnail__imagem"
        loading="lazy"
        decoding="async"
        @error="falhou = true"
      />
      <i
        v-else
        class="bi bi-file-earmark-image ui-thumbnail__icone"
        aria-hidden="true"
      />
      <span v-if="marca" class="ui-thumbnail__marca" aria-hidden="true">
        <i
          :class="[
            'bi',
            marca === 'completo'
              ? 'bi-check-circle-fill'
              : 'bi-exclamation-circle-fill',
            'ui-thumbnail__icone',
          ]"
        />
      </span>
    </template>
  </button>
</template>

<script setup>
import { computed, ref, watch } from "vue";

defineOptions({ name: "UiThumbnail" });

const props = defineProps({
  status: {
    type: String,
    default: "ativo",
    validator: (valor) =>
      ["ativo", "selecionado", "inativo", "adicionar"].includes(valor),
  },
  src: {
    type: String,
    default: "",
  },
  // Nome do botão, com o que a marca indica: "Imagem 2 de 5, dados completos".
  rotulo: {
    type: String,
    required: true,
  },
  // Selos das telas de envio: dados completos ou com erro.
  marca: {
    type: String,
    default: "",
    validator: (valor) => ["", "completo", "erro"].includes(valor),
  },
});

const falhou = ref(false);
watch(
  () => props.src,
  () => {
    falhou.value = false;
  },
);

const semImagem = computed(
  () => props.status !== "adicionar" && (!props.src || falhou.value),
);
</script>

<style scoped>
/* thumbnail do LINA, com os selos das telas de envio. Interação: decisão
   dec-33. */
.ui-thumbnail {
  position: relative;
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: var(--thumbnail-largura);
  height: var(--thumbnail-altura);
  padding: 0;
  border: 0;
  border-radius: var(--thumbnail-raio);
  background-color: var(--Branco);
  color: var(--Cinza_M);
}

.ui-thumbnail__imagem {
  display: block;
  width: 100%;
  height: 100%;
  border-radius: inherit;
  object-fit: cover;
}

.ui-thumbnail__icone {
  font-size: var(--thumbnail-icone);
  line-height: 1;
}

.ui-thumbnail__icone::before {
  display: block;
  vertical-align: top;
}

.ui-thumbnail--sem-imagem {
  background-color: var(--Off_white);
}

/* Traço por dentro, como o do Figma (0,3px), sem ocupar espaço. */
.ui-thumbnail--adicionar {
  box-shadow: inset 0 0 0 var(--thumbnail-borda-adicionar) var(--Cinza_E);
}

.ui-thumbnail--adicionar:hover .ui-thumbnail__icone {
  color: var(--Laranja_E);
}

/* Inativo: a imagem a 20% sobre o Branco, como no Figma. */
.ui-thumbnail--inativo .ui-thumbnail__imagem {
  opacity: 0.2;
}

.ui-thumbnail:disabled {
  cursor: not-allowed;
}

.ui-thumbnail__marca {
  position: absolute;
  inset: 0;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: inherit;
  color: var(--Branco);
}

.ui-thumbnail--completo .ui-thumbnail__marca {
  background-color: color-mix(in srgb, var(--Positivo_M) 50%, transparent);
}

.ui-thumbnail--erro .ui-thumbnail__marca {
  background-color: color-mix(in srgb, var(--Negativo_M) 50%, transparent);
}

/* Seleção: traço Azul_M centrado na borda, metade por dentro e metade por
   fora, por cima do selo. */
.ui-thumbnail--selecionado::after {
  content: "";
  position: absolute;
  inset: calc(var(--thumbnail-selecao) / -2);
  z-index: 2;
  border: var(--thumbnail-selecao) solid var(--Azul_M);
  border-radius: calc(var(--thumbnail-raio) + var(--thumbnail-selecao) / 2);
  pointer-events: none;
}

.ui-thumbnail:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

/* O foco fica além do traço azul, para não se confundir com a seleção. */
.ui-thumbnail--selecionado:focus-visible {
  outline-offset: calc(var(--thumbnail-selecao) / 2 + var(--foco-afastamento));
}
</style>
