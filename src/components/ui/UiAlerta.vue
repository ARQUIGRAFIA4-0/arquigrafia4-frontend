<template>
  <div
    class="ui-alerta"
    :class="[
      `ui-alerta--${tipo}`,
      {
        'ui-alerta--destaque': destaque,
        'ui-alerta--compacto': compacto,
      },
    ]"
    :role="papel"
  >
    <i
      :class="['bi', `bi-${iconeAtual}`, 'ui-alerta__icone']"
      aria-hidden="true"
    />
    <div class="ui-alerta__texto">
      <slot />
    </div>
    <RouterLink
      v-if="textoAcao && paraAcao"
      :to="paraAcao"
      class="ui-alerta__acao"
      @click="emit('acao')"
    >
      {{ textoAcao }}
    </RouterLink>
    <button
      v-else-if="textoAcao"
      type="button"
      class="ui-alerta__acao"
      @click="emit('acao')"
    >
      {{ textoAcao }}
    </button>
    <button
      v-else-if="fechavel"
      type="button"
      class="ui-alerta__fechar"
      aria-label="Fechar aviso"
      @click="emit('fechar')"
    >
      <i class="bi bi-x" aria-hidden="true" />
    </button>
  </div>
</template>

<script>
const ICONES = {
  erro: "exclamation-triangle-fill",
  sucesso: "check-all",
  informe: "arrow-up-right-circle-fill",
};
</script>

<script setup>
import { computed, watchEffect } from "vue";

defineOptions({ name: "UiAlerta" });

const props = defineProps({
  tipo: {
    type: String,
    default: "informe",
    validator: (valor) => Object.keys(ICONES).includes(valor),
  },
  // Fundo na cor do tipo, com o conteúdo em Branco.
  destaque: {
    type: Boolean,
    default: false,
  },
  // Nome do Bootstrap Icon, sem "bi-"; sem ele, vale o ícone do tipo.
  icone: {
    type: String,
    default: "",
  },
  // Mostra o X, que dispara `fechar`.
  fechavel: {
    type: Boolean,
    default: false,
  },
  // Ação em texto, que dispara `acao`; com paraAcao, vira um link de rota.
  textoAcao: {
    type: String,
    default: "",
  },
  paraAcao: {
    type: [String, Object],
    default: undefined,
  },
  // Medidas do celular em qualquer tela, como nas dicas sobre o mapa.
  compacto: {
    type: Boolean,
    default: false,
  },
  // Para mensagens que aparecem depois de uma ação: o leitor de tela as lê na
  // hora. Sem anunciar, o alerta é uma caixa informativa fixa.
  anunciar: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["fechar", "acao"]);

const iconeAtual = computed(() => props.icone || ICONES[props.tipo]);

const papel = computed(() => {
  if (!props.anunciar) return undefined;
  return props.tipo === "erro" ? "alert" : "status";
});

if (import.meta.env.DEV) {
  watchEffect(() => {
    if (props.textoAcao && props.fechavel) {
      console.warn(
        "[UiAlerta] Use textoAcao ou fechavel: o Figma tem uma ação só.",
      );
    }
    if (props.paraAcao && !props.textoAcao) {
      console.warn("[UiAlerta] paraAcao precisa de textoAcao.");
    }
  });
}
</script>

<style scoped>
/* Alerta do LINA. Fechar e ação: decisão dec-28. */
.ui-alerta {
  --_cor: var(--Cinza_E);
  --_fundo: var(--Off_white);
  --_padding-y: var(--alerta-padding-y-mobile);
  --_fs: var(--alerta-fs-mobile);
  --_lh: var(--alerta-lh-mobile);
  --_icone: var(--alerta-icone-mobile);
  --_fechar: var(--alerta-fechar-mobile);
  --_acao-fs: var(--alerta-acao-fs-mobile);
  --_acao-lh: var(--alerta-acao-lh-mobile);

  display: flex;
  align-items: center;
  gap: var(--alerta-gap);
  box-sizing: border-box;
  width: 100%;
  padding: var(--_padding-y) var(--alerta-padding-direita) var(--_padding-y)
    var(--alerta-padding-esquerda);
  border-radius: var(--alerta-raio);
  /* A borda fica por dentro, como no Figma: não muda a altura nem o recuo. */
  box-shadow:
    inset var(--alerta-borda-lateral) 0 0 0 var(--_cor),
    inset 0 0 0 var(--alerta-borda) var(--_cor);
  /* Sem sombras no modo de alto contraste, o contorno marca a caixa. */
  outline: 1px solid transparent;
  outline-offset: -1px;
  background-color: var(--_fundo);
  color: var(--_cor);
}

.ui-alerta--erro {
  --_cor: var(--Negativo_E);
  --_fundo: var(--Negativo_C);
}

.ui-alerta--sucesso {
  --_cor: var(--Positivo_E);
  --_fundo: var(--Positivo_C);
}

.ui-alerta--destaque {
  box-shadow: none;
  background-color: var(--_cor);
  color: var(--Branco);
}

.ui-alerta__icone {
  flex: 0 0 auto;
  font-size: var(--_icone);
  line-height: 1;
}

.ui-alerta__icone::before {
  display: block;
  vertical-align: top;
}

.ui-alerta__texto {
  flex: 1 1 auto;
  min-width: 0;
  font-size: var(--_fs);
  font-weight: 400;
  line-height: var(--_lh);
  font-variation-settings: var(--fonte-9pt);
}

/* Ação em texto: a área de toque tem 24px de altura sem mudar o desenho. */
.ui-alerta__acao {
  position: relative;
  flex: 0 0 auto;
  padding: 0;
  border: 0;
  border-radius: 2px;
  background: none;
  color: inherit;
  font-size: var(--_acao-fs);
  font-style: italic;
  line-height: var(--_acao-lh);
  text-decoration: underline;
  white-space: nowrap;
}

.ui-alerta__acao:hover {
  color: inherit;
}

.ui-alerta__acao::after {
  content: "";
  position: absolute;
  top: 50%;
  right: 0;
  left: 0;
  height: var(--espaco-g);
  transform: translateY(-50%);
}

/* O X tem 24px de toque; a margem negativa mantém o tamanho do desenho. */
.ui-alerta__fechar {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: var(--espaco-g);
  height: var(--espaco-g);
  margin: calc((var(--_fechar) - var(--espaco-g)) / 2);
  padding: 0;
  border: 0;
  border-radius: 50%;
  background: none;
  color: inherit;
  line-height: 1;
}

.ui-alerta__fechar .bi {
  font-size: var(--_fechar);
}

.ui-alerta__fechar .bi::before {
  display: block;
  vertical-align: top;
}

.ui-alerta__acao:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

.ui-alerta__fechar:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: calc(-1 * var(--foco-largura));
}

/* Sobre o fundo escuro do destaque, o Laranja_E não tem contraste. */
.ui-alerta--destaque .ui-alerta__acao:focus-visible,
.ui-alerta--destaque .ui-alerta__fechar:focus-visible {
  outline-color: var(--Branco);
}

@media (min-width: 768px) {
  .ui-alerta:not(.ui-alerta--compacto) {
    --_padding-y: var(--alerta-padding-y-desk);
    --_fs: var(--alerta-fs-desk);
    --_lh: var(--alerta-lh-desk);
    --_icone: var(--alerta-icone-desk);
    --_fechar: var(--alerta-fechar-desk);
    --_acao-fs: var(--alerta-acao-fs-desk);
    --_acao-lh: var(--alerta-acao-lh-desk);
  }
}
</style>
