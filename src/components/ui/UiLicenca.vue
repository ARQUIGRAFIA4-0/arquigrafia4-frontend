<template>
  <img
    class="ui-licenca"
    :src="imagem.src"
    width="42"
    :height="imagem.altura"
    :alt="textoAlternativo"
  />
</template>

<script>
import ccBy from "@/assets/logo_CC-BY.png";
import ccByNc from "@/assets/logo_CC-BY-NC.png";
import ccByNcNd from "@/assets/logo_CC-BY-NC-ND.png";
import ccByNcSa from "@/assets/logo_CC-BY-NC-SA.png";
import ccByNd from "@/assets/logo_CC-BY-ND.png";
import ccBySa from "@/assets/logo_CC-BY-SA.png";
import cc0 from "@/assets/logo_CC0.png";

// Os glifos empilhados do Figma: 42px de largura e um glifo a cada 50px.
const LICENCAS = {
  "CC BY": { src: ccBy, altura: 42 },
  "CC BY-SA": { src: ccBySa, altura: 92 },
  "CC BY-NC": { src: ccByNc, altura: 92 },
  "CC BY-NC-SA": { src: ccByNcSa, altura: 142 },
  "CC BY-ND": { src: ccByNd, altura: 92 },
  "CC BY-NC-ND": { src: ccByNcNd, altura: 142 },
  CC0: { src: cc0, altura: 42 },
};
</script>

<script setup>
import { computed } from "vue";

defineOptions({ name: "UiLicenca" });

const props = defineProps({
  licenca: {
    type: String,
    required: true,
    validator: (valor) => Object.keys(LICENCAS).includes(valor),
  },
  // Vazio quando o nome da licença já aparece ao lado.
  alt: {
    type: String,
    default: null,
  },
});

const imagem = computed(() => LICENCAS[props.licenca] || LICENCAS["CC BY"]);

const textoAlternativo = computed(() => {
  if (props.alt !== null) return props.alt;
  return `Licença Creative Commons ${props.licenca.replace(/^CC /, "")}`;
});
</script>

<style scoped>
/* Creative Commons do LINA: a imagem fica no tamanho natural. */
.ui-licenca {
  display: block;
  flex: none;
  width: var(--licenca-largura);
  height: auto;
}
</style>
