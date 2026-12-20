<template>
  <span
    class="ui-avatar"
    :class="[
      `ui-avatar--${tipo}`,
      `ui-avatar--${tamanhoAtual}`,
      { 'ui-avatar--reserva': !mostrarFoto },
    ]"
    :role="!mostrarFoto && alt ? 'img' : undefined"
    :aria-label="!mostrarFoto && alt ? alt : undefined"
  >
    <img
      v-if="mostrarFoto"
      :src="src"
      :alt="alt"
      class="ui-avatar__foto"
      loading="lazy"
      decoding="async"
      @error="falhou = true"
    />
    <i
      v-else
      :class="[
        'bi',
        tipo === 'coletivo' ? 'bi-people' : 'bi-person-fill',
        'ui-avatar__icone',
      ]"
      aria-hidden="true"
    />
  </span>
</template>

<script>
const TAMANHOS = [24, 30, 36, 50, 70, 100];
</script>

<script setup>
import { computed, ref, watch } from "vue";

defineOptions({ name: "UiAvatar" });

const props = defineProps({
  // URL da foto, por exemplo resolveAvatarUrl(usuario); sem ela, a reserva.
  src: {
    type: String,
    default: null,
  },
  tipo: {
    type: String,
    default: "pessoa",
    validator: (valor) => ["pessoa", "coletivo"].includes(valor),
  },
  // Sem tamanho: 70 para pessoa e 50 para coletivo, como no Figma.
  tamanho: {
    type: Number,
    default: undefined,
    validator: (valor) => TAMANHOS.includes(valor),
  },
  // Vazio quando o nome aparece ao lado: a foto não repete o que já está escrito.
  alt: {
    type: String,
    default: "",
  },
});

const falhou = ref(false);
watch(
  () => props.src,
  () => {
    falhou.value = false;
  },
);

const mostrarFoto = computed(() => Boolean(props.src) && !falhou.value);

const tamanhoAtual = computed(
  () => props.tamanho ?? (props.tipo === "coletivo" ? 50 : 70),
);
</script>

<style scoped>
/* Avatar do LINA (perfil_individual, perfil_coletivo e perfil_individual_menu).
   Escala, forma e reserva: decisão dec-32. */
.ui-avatar {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: var(--_tamanho);
  height: var(--_tamanho);
  overflow: hidden;
  border-radius: var(--_raio);
  vertical-align: middle;
}

.ui-avatar--24 {
  --_tamanho: var(--avatar-24);
  --_raio: var(--avatar-raio-24);
}

.ui-avatar--30 {
  --_tamanho: var(--avatar-30);
  --_raio: var(--avatar-raio-30);
}

.ui-avatar--36 {
  --_tamanho: var(--avatar-36);
  --_raio: var(--avatar-raio-36);
}

.ui-avatar--50 {
  --_tamanho: var(--avatar-50);
  --_raio: var(--avatar-raio);
}

.ui-avatar--70 {
  --_tamanho: var(--avatar-70);
  --_raio: var(--avatar-raio);
}

.ui-avatar--100 {
  --_tamanho: var(--avatar-100);
  --_raio: var(--avatar-raio);
}

.ui-avatar--coletivo {
  border-radius: 50%;
}

.ui-avatar__foto {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Reserva do Figma: pessoa em Laranja_E com a silhueta em Laranja_M; coletivo
   em círculo Laranja_E com o ícone em Branco. */
.ui-avatar--reserva {
  background-color: var(--Laranja_E);
}

/* A silhueta ocupa o quadro e desce 1/8, para os ombros encostarem na borda de
   baixo, como no Figma. */
.ui-avatar__icone {
  color: var(--Laranja_M);
  font-size: var(--_tamanho);
  line-height: 1;
  transform: translateY(12.5%);
}

.ui-avatar__icone::before {
  display: block;
  vertical-align: top;
}

.ui-avatar--coletivo .ui-avatar__icone {
  color: var(--Branco);
  font-size: calc(var(--_tamanho) * 0.7);
  transform: none;
}
</style>
