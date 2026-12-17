<template>
  <div
    class="ui-seletor-lista dropdown"
    :class="[
      $attrs.class,
      {
        'ui-seletor-lista--texto': Boolean(texto),
        'ui-seletor-lista--campo': campo,
      },
    ]"
    :style="$attrs.style"
  >
    <!-- O dropdown do Bootstrap (data-bs-toggle) abre, fecha e cuida das setas
         e do Esc; aria-expanded é atualizado por ele. -->
    <button
      ref="botao"
      v-bind="atributosBotao()"
      type="button"
      class="ui-seletor-lista__botao"
      data-bs-toggle="dropdown"
      aria-haspopup="menu"
      aria-expanded="false"
    >
      <template v-if="texto">
        <i
          class="bi bi-chevron-down ui-seletor-lista__chevron"
          aria-hidden="true"
        />
        <span>{{ texto }}</span>
      </template>
      <template v-else>
        <i
          :class="['bi', `bi-${icone}`, 'ui-seletor-lista__icone']"
          aria-hidden="true"
        />
        <i
          class="bi bi-chevron-down ui-seletor-lista__chevron"
          aria-hidden="true"
        />
      </template>
    </button>

    <ul class="dropdown-menu ui-seletor-lista__menu" role="menu">
      <li v-for="opcao in opcoes" :key="opcao.valor" role="none">
        <button
          type="button"
          class="dropdown-item ui-seletor-lista__item"
          role="menuitemradio"
          :aria-checked="String(opcao.valor === modelo)"
          :disabled="opcao.inativo"
          @click="escolher(opcao.valor)"
        >
          <i class="bi bi-check ui-seletor-lista__check" aria-hidden="true" />
          <i
            v-if="opcao.icone"
            :class="['bi', `bi-${opcao.icone}`, 'ui-seletor-lista__item-icone']"
            aria-hidden="true"
          />
          <span>{{ opcao.texto }}</span>
        </button>
      </li>
    </ul>
  </div>
</template>

<script setup>
import { onBeforeUnmount, ref, useAttrs, watchEffect } from "vue";
import { Dropdown } from "bootstrap";

defineOptions({ name: "UiSeletorLista", inheritAttrs: false });

const props = defineProps({
  // [{ valor, texto, icone?, inativo? }]; icone é o nome do Bootstrap Icon sem "bi-".
  opcoes: {
    type: Array,
    required: true,
    validator: (lista) =>
      lista.every((opcao) => opcao && "valor" in opcao && opcao.texto),
  },
  icone: {
    type: String,
    default: "",
  },
  texto: {
    type: String,
    default: "",
  },
  // Rótulo com lista dentro da caixa de texto (UiCaixaTexto).
  campo: {
    type: Boolean,
    default: false,
  },
});

const modelo = defineModel({ type: [String, Number], default: null });

const attrs = useAttrs();
const botao = ref(null);

// class e style ficam na raiz; o resto (aria-label, id, disabled) vai para o botão.
const atributosBotao = () =>
  Object.fromEntries(
    Object.entries(attrs).filter(
      ([nome]) => !["class", "style"].includes(nome),
    ),
  );

// Ao escolher, o foco volta ao botão, porque o menu fecha.
const escolher = (valor) => {
  modelo.value = valor;
  botao.value?.focus();
};

onBeforeUnmount(() => {
  if (botao.value) Dropdown.getInstance(botao.value)?.dispose();
});

if (import.meta.env.DEV) {
  watchEffect(() => {
    if (!props.texto && !props.icone) {
      console.warn("[UiSeletorLista] Informe `texto` ou `icone`.");
    } else if (!props.texto && !attrs["aria-label"]) {
      console.warn(
        `[UiSeletorLista] Seletor só com ícone ("${props.icone}") precisa de aria-label.`,
      );
    }
  });
}
</script>

<style scoped>
/* Seletor_lista do LINA, neutro e com menu escuro, como nas telas (dec-22).
   Altura: decisão dec-16; texto: dec-14. */
.ui-seletor-lista {
  display: inline-block;
}

.ui-seletor-lista__botao {
  display: inline-flex;
  align-items: center;
  gap: var(--espaco-pp);
  box-sizing: border-box;
  height: var(--control-height-mobile);
  padding: 0 var(--espaco-pp);
  border: 0;
  border-radius: var(--seletor-lista-raio);
  background-color: var(--Off_white);
  color: var(--Cinza_E);
  font-size: var(--btn-uni-fs);
  font-weight: var(--btn-uni-fw);
  line-height: var(--btn-uni-lh);
  font-variation-settings: var(--fonte-9pt);
  white-space: nowrap;
}

.ui-seletor-lista--texto .ui-seletor-lista__botao {
  gap: var(--seletor-lista-gap-texto);
}

.ui-seletor-lista__icone {
  font-size: var(--seletor-lista-icone);
  line-height: 1;
}

.ui-seletor-lista__chevron {
  font-size: var(--seletor-lista-chevron);
  line-height: 1;
  transition: transform 0.15s ease;
}

/* Hover: decisão dec-20. Só fechado: aberto, o botão fica da cor do menu. */
.ui-seletor-lista__botao:hover:not(:disabled):not([aria-expanded="true"]) {
  background-color: color-mix(in srgb, var(--Cinza_E) 8%, var(--Off_white));
}

/* Dentro da caixa de texto: Cinza_M com conteúdo Branco, na altura da caixa e
   com os cantos dela à esquerda (caixa_texto do LINA). O hover segue a dec-20. */
.ui-seletor-lista--campo {
  display: flex;
  flex: 0 0 auto;
  align-self: stretch;
}

.ui-seletor-lista--campo .ui-seletor-lista__botao {
  height: auto;
  border-radius: calc(var(--caixa-texto-raio) - var(--caixa-texto-borda)) 0 0
    calc(var(--caixa-texto-raio) - var(--caixa-texto-borda));
  background-color: var(--Cinza_M);
  color: var(--Branco);
}

.ui-seletor-lista--campo
  .ui-seletor-lista__botao:hover:not(:disabled):not([aria-expanded="true"]) {
  background-color: color-mix(in srgb, var(--Branco) 8%, var(--Cinza_M));
}

/* Aberto (menu=aberto no Figma). */
.ui-seletor-lista__botao[aria-expanded="true"],
.ui-seletor-lista--campo .ui-seletor-lista__botao[aria-expanded="true"] {
  background-color: var(--Cinza_E);
  color: var(--Branco);
}

.ui-seletor-lista__botao[aria-expanded="true"] .ui-seletor-lista__chevron {
  transform: rotate(180deg);
}

.ui-seletor-lista__botao:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

/* Inativo como o Botão_p: decisões dec-19 e dec-27. */
.ui-seletor-lista__botao:disabled {
  opacity: var(--botao-inativo-opacidade);
  cursor: not-allowed;
}

/* menu_opções do LINA, escuro (Dark_mode=on). Os 14px entre itens viram
   padding de cada item, para o clique e o hover ocuparem a linha. */
.ui-seletor-lista__menu {
  --bs-dropdown-min-width: 0;
  --bs-dropdown-padding-x: 0;
  --bs-dropdown-padding-y: calc(
    var(--menu-opcoes-padding-vertical) - var(--menu-opcoes-gap) / 2
  );
  --bs-dropdown-border-width: 0;
  --bs-dropdown-border-radius: var(--menu-opcoes-raio);
  --bs-dropdown-font-size: var(--p-fs);
  --bs-dropdown-bg: var(--Cinza_E);
  --bs-dropdown-link-color: var(--Off_white);
  --bs-dropdown-link-hover-color: var(--Off_white);
  --bs-dropdown-link-hover-bg: var(--Preto);
  --bs-dropdown-link-active-color: var(--Off_white);
  --bs-dropdown-link-active-bg: var(--Preto);
  --bs-dropdown-link-disabled-color: var(--Cinza_C);
  --bs-dropdown-item-padding-x: var(--menu-opcoes-padding-horizontal);
  --bs-dropdown-item-padding-y: calc(var(--menu-opcoes-gap) / 2);

  box-shadow: var(--Sombra_P);
}

/* item_menu do LINA. */
.ui-seletor-lista__item {
  display: flex;
  align-items: center;
  gap: var(--item-menu-gap);
  line-height: var(--p-lh);
}

/* O Bootstrap tira os eventos do item inativo; sem eles, o cursor de bloqueio
   (dec-27) não aparece. O fundo continua sem hover. */
.ui-seletor-lista__item:disabled {
  pointer-events: auto;
  cursor: not-allowed;
}

.ui-seletor-lista__check {
  font-size: var(--item-menu-check);
  line-height: 1;
}

.ui-seletor-lista__item[aria-checked="false"] .ui-seletor-lista__check {
  visibility: hidden;
}

.ui-seletor-lista__item-icone {
  font-size: var(--item-menu-icone);
  line-height: 1;
}

/* Foco por dentro do item, em Laranja_M sobre o menu escuro (decisão dec-21). */
.ui-seletor-lista__item:focus-visible {
  outline: var(--foco-largura) solid var(--Laranja_M);
  outline-offset: calc(-1 * var(--foco-largura));
}

@media (min-width: 768px) {
  .ui-seletor-lista__botao {
    height: var(--control-height-desk);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ui-seletor-lista__chevron {
    transition: none;
  }
}
</style>
