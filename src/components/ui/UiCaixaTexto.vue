<template>
  <div
    class="ui-caixa-texto"
    :class="[
      $attrs.class,
      `ui-caixa-texto--${estadoAtual}`,
      {
        'ui-caixa-texto--multilinha': multilinha,
        'ui-caixa-texto--rotulo': temRotulo,
      },
    ]"
    :style="$attrs.style"
  >
    <template v-if="temRotulo">
      <UiSeletorLista
        v-if="opcoesRotulo.length"
        v-model="rotulo"
        campo
        :opcoes="opcoesRotulo"
        :texto="textoRotulo"
        :disabled="inativo"
      />
      <span v-else :id="idRotulo" class="ui-caixa-texto__rotulo">
        {{ rotulo }}
      </span>
    </template>
    <textarea
      v-if="multilinha"
      v-model="modelo"
      v-bind="atributosEntrada"
      class="ui-caixa-texto__entrada"
    />
    <input
      v-else
      v-model="modelo"
      v-bind="atributosEntrada"
      class="ui-caixa-texto__entrada"
    />
    <button
      v-if="iconeAcao"
      type="button"
      class="ui-caixa-texto__acao"
      :aria-label="textoAcao"
      :disabled="inativo || acaoInativa"
      @click="emit('acao')"
    >
      <i :class="['bi', `bi-${iconeAcao}`]" aria-hidden="true" />
    </button>
  </div>
</template>

<script>
let instancias = 0;
</script>

<script setup>
import { computed, inject, onBeforeUnmount, useAttrs, watchEffect } from "vue";
import UiSeletorLista from "@/components/ui/UiSeletorLista.vue";
import { CONTEXTO_CAMPO } from "@/components/ui/contextoCampo";

defineOptions({ name: "UiCaixaTexto", inheritAttrs: false });

const props = defineProps({
  // Campo de várias linhas (Dimensão=txt longo no Figma).
  multilinha: {
    type: Boolean,
    default: false,
  },
  // Sem estado, vale o da entrada de dado em volta (ou "ativo").
  estado: {
    type: String,
    default: undefined,
    validator: (valor) => ["ativo", "erro", "validado"].includes(valor),
  },
  // Com opções, o rótulo vira um Seletor_lista e v-model:rotulo guarda o valor
  // escolhido: [{ valor, texto, inativo? }].
  opcoesRotulo: {
    type: Array,
    default: () => [],
    validator: (lista) =>
      lista.every((opcao) => opcao && "valor" in opcao && opcao.texto),
  },
  // Ícone à direita (nome do Bootstrap Icon, sem "bi-"), que dispara `acao`.
  iconeAcao: {
    type: String,
    default: "",
  },
  textoAcao: {
    type: String,
    default: "",
  },
  // Desativa só o ícone de ação, enquanto não há o que adicionar.
  acaoInativa: {
    type: Boolean,
    default: false,
  },
  // Mostra "12 / 500 caracteres" no texto de apoio da entrada de dado em
  // volta; o limite é o maxlength.
  contador: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["acao"]);

const modelo = defineModel({ type: [String, Number], default: "" });

// Rótulo do Figma: texto fixo à esquerda ou, com opcoesRotulo, o valor escolhido.
const rotulo = defineModel("rotulo", {
  type: [String, Number],
  default: null,
});

const attrs = useAttrs();
const contexto = inject(CONTEXTO_CAMPO, null);

const limite = () => Number(attrs.maxlength ?? attrs.maxLength) || 0;

contexto?.value.informarContagem?.(() =>
  props.contador && limite()
    ? { atual: String(modelo.value ?? "").length, limite: limite() }
    : null,
);
onBeforeUnmount(() => contexto?.value.informarContagem?.(null));

const estadoAtual = computed(
  () => props.estado || contexto?.value.estado || "ativo",
);
const idRotulo = `ui-caixa-texto-rotulo-${++instancias}`;

const temRotulo = computed(
  () =>
    !props.multilinha &&
    (props.opcoesRotulo.length > 0 ||
      (rotulo.value !== null && rotulo.value !== "")),
);

const textoRotulo = computed(
  () =>
    props.opcoesRotulo.find((opcao) => opcao.valor === rotulo.value)?.texto ||
    "Selecione",
);

const inativo = computed(
  () => attrs.disabled !== undefined && attrs.disabled !== false,
);

// class e style ficam na raiz; o resto (id, name, type, placeholder, disabled,
// aria-*) vai para o input ou o textarea. Dentro de uma entrada de dado, o id e
// o texto de apoio vêm dela; o rótulo fixo também entra na descrição.
const atributosEntrada = computed(() => {
  const resto = Object.fromEntries(
    Object.entries(attrs).filter(
      ([nome]) => !["class", "style"].includes(nome),
    ),
  );
  const rotuloFixo = temRotulo.value && !props.opcoesRotulo.length;
  const descricao = [
    resto["aria-describedby"],
    contexto?.value.idApoio,
    rotuloFixo && idRotulo,
  ]
    .filter(Boolean)
    .join(" ");
  return {
    ...(props.multilinha ? {} : { type: "text" }),
    id: contexto?.value.id,
    ...resto,
    "aria-describedby": descricao || undefined,
    "aria-invalid":
      estadoAtual.value === "erro" ? "true" : resto["aria-invalid"],
  };
});

if (import.meta.env.DEV) {
  watchEffect(() => {
    const nomeado =
      contexto || attrs.id || attrs["aria-label"] || attrs["aria-labelledby"];
    if (!nomeado) {
      console.warn(
        "[UiCaixaTexto] Informe um id ligado a um <label>, um aria-label ou um aria-labelledby.",
      );
    }
    if (props.contador && (!contexto || !limite())) {
      console.warn(
        "[UiCaixaTexto] O contador precisa de maxlength e aparece no texto de apoio de uma UiEntradaDado.",
      );
    }
    if (props.iconeAcao && !props.textoAcao) {
      console.warn(
        `[UiCaixaTexto] O ícone de ação ("${props.iconeAcao}") precisa de textoAcao.`,
      );
    }
  });
}
</script>

<style scoped>
/* caixa_texto do LINA. Altura: decisão dec-12; foco: dec-02; validado: dec-13;
   inativo e hover: dec-25. */
.ui-caixa-texto {
  display: flex;
  align-items: center;
  box-sizing: border-box;
  width: 100%;
  height: var(--control-height-mobile);
  padding: 0 var(--caixa-texto-padding-x);
  border: var(--caixa-texto-borda) solid var(--Preto);
  border-radius: var(--caixa-texto-raio);
  background-color: var(--Off_white);
  color: var(--Cinza_M);
}

.ui-caixa-texto--multilinha {
  align-items: flex-start;
  height: auto;
  min-height: var(--caixa-texto-longo-altura);
  padding-block: var(--caixa-texto-padding-y);
}

/* O rótulo ocupa a altura toda, encostado na borda da esquerda. */
.ui-caixa-texto--rotulo {
  padding-left: 0;
}

.ui-caixa-texto--erro {
  border-color: var(--Negativo_E);
}

.ui-caixa-texto--validado {
  border-color: var(--Positivo_M);
}

/* O foco é desenhado na caixa, por fora da borda, para não se confundir com
   as cores de erro e de validado. */
.ui-caixa-texto:has(.ui-caixa-texto__entrada:focus-visible) {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

.ui-caixa-texto__rotulo {
  display: flex;
  flex: 0 0 auto;
  align-items: center;
  align-self: stretch;
  padding: 0 var(--espaco-pp);
  border-radius: calc(var(--caixa-texto-raio) - var(--caixa-texto-borda)) 0 0
    calc(var(--caixa-texto-raio) - var(--caixa-texto-borda));
  background-color: var(--Cinza_M);
  color: var(--Branco);
  font-size: var(--btn-uni-fs);
  font-weight: var(--btn-uni-fw);
  line-height: var(--btn-uni-lh);
  font-variation-settings: var(--fonte-9pt);
  white-space: nowrap;
}

.ui-caixa-texto--rotulo .ui-caixa-texto__entrada {
  margin-left: var(--caixa-texto-padding-x);
}

.ui-caixa-texto__entrada {
  flex: 1 1 auto;
  align-self: stretch;
  min-width: 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font-size: var(--entrada-fs);
  font-weight: var(--entrada-fw);
  line-height: var(--entrada-lh);
}

.ui-caixa-texto__entrada:focus-visible {
  outline: none;
}

.ui-caixa-texto__entrada::placeholder {
  font-variation-settings: var(--fonte-9pt);
}

textarea.ui-caixa-texto__entrada {
  min-height: calc(
    var(--caixa-texto-longo-altura) - 2 * var(--caixa-texto-padding-y) - 2 *
      var(--caixa-texto-borda)
  );
  resize: vertical;
}

.ui-caixa-texto__acao {
  display: inline-flex;
  flex: 0 0 auto;
  margin-left: var(--caixa-texto-gap);
  padding: 0;
  border: 0;
  border-radius: 2px;
  background: none;
  color: var(--Cinza_E);
  line-height: 1;
}

.ui-caixa-texto__acao .bi {
  font-size: var(--caixa-texto-icone);
}

.ui-caixa-texto__acao .bi::before {
  display: block;
  vertical-align: top;
}

.ui-caixa-texto__acao:hover:not(:disabled) {
  color: var(--Laranja_E);
}

.ui-caixa-texto__acao:focus-visible {
  outline: var(--foco-largura) solid var(--foco-cor);
  outline-offset: var(--foco-afastamento);
}

/* Inativo: borda, texto e ícone em Cinza_C, com o cursor de bloqueio
   (decisões dec-25 e dec-27). */
.ui-caixa-texto:has(.ui-caixa-texto__entrada:disabled) {
  border-color: var(--Cinza_C);
  color: var(--Cinza_C);
  cursor: not-allowed;
}

.ui-caixa-texto__entrada:disabled {
  -webkit-text-fill-color: currentColor;
  opacity: 1;
  cursor: not-allowed;
}

.ui-caixa-texto__entrada:disabled::placeholder {
  color: var(--Cinza_C);
}

.ui-caixa-texto:has(.ui-caixa-texto__entrada:disabled) .ui-caixa-texto__rotulo {
  background-color: var(--Cinza_C);
}

.ui-caixa-texto__acao:disabled {
  color: var(--Cinza_C);
  cursor: not-allowed;
}

@media (min-width: 768px) {
  .ui-caixa-texto:not(.ui-caixa-texto--multilinha) {
    height: var(--control-height-desk);
  }
}
</style>
