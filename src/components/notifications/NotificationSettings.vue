<template>
  <section class="notification-settings" aria-labelledby="notification-settings-titulo">
    <AppToast
      class="notification-settings__aviso"
      variant="solid"
      :toasts="toast.toasts.value"
      @close="toast.hide"
      @pause="toast.pause"
      @resume="toast.resume"
    />

    <h3 id="notification-settings-titulo">Notificações por e-mail</h3>
    <p class="notification-settings__intro">
      Escolha quais avisos do Arquigrafia você quer receber no seu e-mail. Eles
      também aparecem no ícone de notificações, no topo do site.
    </p>

    <div v-if="loadState === 'loading'" class="notification-settings__estado" role="status">
      <span class="spinner-border spinner-border-sm" aria-hidden="true" />
      Carregando preferências...
    </div>

    <div v-else-if="loadState === 'error'" class="notification-settings__estado" role="alert">
      <p class="mb-0">Não foi possível carregar suas preferências.</p>
      <button type="button" class="btn btn-outline-secondary" @click="loadPreferences">
        Tentar novamente
      </button>
    </div>

    <form v-else-if="form" class="notification-settings__form" @submit.prevent="save">
      <div class="notification-settings__secao">
        <div class="notification-settings__opcao">
          <label class="notification-settings__rotulo" for="notificacoes-email">
            <span class="notification-settings__rotulo-titulo notification-settings__rotulo-titulo--forte">
              Receber notificações por e-mail
            </span>
            <span class="notification-settings__rotulo-detalhe">
              Desligado, você não recebe nenhum aviso por e-mail, mas eles
              continuam aparecendo no ícone de notificações. E-mails da conta,
              como verificação de cadastro e recuperação de senha, continuam
              sendo enviados.
            </span>
          </label>
          <div class="form-check form-switch m-0">
            <input
              id="notificacoes-email"
              v-model="form.email_enabled"
              class="form-check-input"
              type="checkbox"
              role="switch"
            />
          </div>
        </div>
      </div>

      <fieldset class="notification-settings__secao" :disabled="!form.email_enabled">
        <legend class="notification-settings__secao-titulo">Escolha o que receber</legend>

        <div v-for="option in OPTIONAL" :key="option.key" class="notification-settings__opcao">
          <label class="notification-settings__rotulo" :for="`notificacoes-${option.key}`">
            <span class="notification-settings__rotulo-titulo">{{ option.title }}</span>
            <span class="notification-settings__rotulo-detalhe">{{ option.detail }}</span>
          </label>
          <div class="form-check form-switch m-0">
            <input
              :id="`notificacoes-${option.key}`"
              v-model="form.email[option.key]"
              class="form-check-input"
              type="checkbox"
              role="switch"
            />
          </div>
        </div>
      </fieldset>

      <section
        class="notification-settings__secao"
        :class="{ 'notification-settings__secao--inativa': !form.email_enabled }"
        aria-labelledby="notificacoes-sempre-titulo"
      >
        <h4 id="notificacoes-sempre-titulo" class="notification-settings__secao-titulo">
          Sempre enviados
        </h4>
        <p class="notification-settings__rotulo-detalhe">
          Com o e-mail ligado, estes avisos sempre chegam, porque dizem respeito
          a decisões sobre você ou sobre o que você enviou:
        </p>
        <ul class="notification-settings__sempre">
          <li v-for="item in ALWAYS_SENT" :key="item">{{ item }}</li>
        </ul>
      </section>

      <div class="row row-cols-2 g-3 mt-2 mb-5">
        <div class="col">
          <button
            type="button"
            class="btn btn-outline-secondary w-100"
            :disabled="!isDirty || isSaving"
            @click="discard"
          >
            Cancelar
          </button>
        </div>
        <div class="col">
          <button type="submit" class="btn btn-secondary w-100" :disabled="!isDirty || isSaving">
            <span v-if="isSaving">
              <span class="spinner-border spinner-border-sm me-2" aria-hidden="true" />
              Salvando...
            </span>
            <span v-else>Salvar preferências</span>
          </button>
        </div>
      </div>
    </form>
  </section>
</template>

<script setup>
import { computed, nextTick, onMounted, ref } from "vue";
import AppToast from "@/components/ui/AppToast.vue";
import { useToast } from "@/composables/useToast";
import { useNotificationsStore } from "@/store/notifications";

defineOptions({ name: "NotificationSettings" });

// Só estes avisos podem ser desligados um a um. Os de ALWAYS_SENT não têm
// opção: chegam sempre que o e-mail estiver ligado.
const OPTIONAL = [
  {
    key: "image_comment_created",
    title: "Comentários nas minhas imagens",
    detail: "Quando alguém comentar uma imagem que você enviou.",
  },
  {
    key: "image_suggestion_created",
    title: "Novas sugestões nas minhas imagens",
    detail: "Quando alguém sugerir alterações nos dados de uma imagem que você enviou.",
  },
];

const ALWAYS_SENT = [
  "Pedidos para participar dos coletivos que você administra",
  "Respostas aos seus pedidos para participar de um coletivo",
  "Respostas às suas sugestões (aceita, aceita em parte ou recusada)",
  "Mudança da sua função em um coletivo",
  "Sua remoção de um coletivo",
  "Exclusão de um coletivo do qual você participa",
  "Exclusão de uma imagem sua por outra pessoa do coletivo",
  "Retirada de uma imagem sua do coletivo por outra pessoa",
];

// "loaded": a seção já tem a altura final (a página usa para rolar até ela).
const emit = defineEmits(["loaded"]);

const notificationsStore = useNotificationsStore();
const toast = useToast();

// idle | loading | ready | error
const loadState = ref("idle");
const isSaving = ref(false);
const saved = ref(null);
const form = ref(null);

const copy = (value) => JSON.parse(JSON.stringify(value));

const isDirty = computed(
  () => Boolean(form.value && saved.value) &&
    JSON.stringify(form.value) !== JSON.stringify(saved.value),
);

async function loadPreferences() {
  loadState.value = "loading";
  try {
    saved.value = await notificationsStore.loadPreferences();
    form.value = copy(saved.value);
    loadState.value = "ready";
  } catch (error) {
    console.error("Erro ao carregar preferências de notificação:", error);
    loadState.value = "error";
  }
  await nextTick();
  emit("loaded");
}

function discard() {
  form.value = copy(saved.value);
}

async function save() {
  if (!isDirty.value || isSaving.value) return;
  isSaving.value = true;
  try {
    saved.value = await notificationsStore.savePreferences(copy(form.value));
    form.value = copy(saved.value);
    toast.show("Preferências de notificação salvas.", "success");
  } catch (error) {
    console.error("Erro ao salvar preferências de notificação:", error);
    toast.show("Não foi possível salvar suas preferências. Tente novamente.", "error");
  } finally {
    isSaving.value = false;
  }
}

onMounted(loadPreferences);
</script>

<style scoped>
.notification-settings__intro {
  margin-bottom: var(--espaco-g);
}

.notification-settings__estado {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--espaco-p);
  margin-bottom: var(--espaco-gg);
}

.notification-settings__form {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-m);
}

/* Cada bloco em um cartão de borda suave. */
.notification-settings__secao {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-g);
  min-width: 0;
  margin: 0;
  padding: var(--espaco-m);
  border: 1px solid color-mix(in srgb, var(--Cinza_C) 60%, var(--Branco));
  border-radius: 5px;
}

@media (min-width: 768px) {
  .notification-settings__secao {
    padding: var(--espaco-g);
  }
}

/* float + largura total: o <legend> vira um item comum do fieldset (como no
   reset do Bootstrap), em vez de ficar sobre a borda. */
.notification-settings__secao-titulo {
  float: left;
  width: 100%;
  margin: 0;
  padding: 0;
  color: var(--h2-color);
  font-size: var(--p-fs);
  font-weight: 700;
  line-height: var(--p-lh);
}

.notification-settings__secao > .notification-settings__rotulo-detalhe {
  margin: calc(-1 * var(--espaco-p)) 0 0;
}

.notification-settings__opcao {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--espaco-m);
}

.notification-settings__rotulo {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: var(--espaco-ppp);
  min-width: 0;
  cursor: pointer;
}

.notification-settings__rotulo-titulo {
  color: var(--Gray-900);
  font-size: var(--p-fs);
  font-weight: 500;
  line-height: var(--p-lh);
}

.notification-settings__rotulo-titulo--forte {
  font-weight: 700;
}

.notification-settings__rotulo-detalhe {
  color: var(--Cinza_M);
  font-size: var(--rotulo-fs);
  line-height: var(--rotulo-lh);
  font-variation-settings: var(--fonte-9pt);
}

.notification-settings__sempre {
  display: flex;
  flex-direction: column;
  gap: var(--espaco-pp);
  margin: calc(-1 * var(--espaco-pp)) 0 0;
  padding-left: var(--espaco-g);
  color: var(--Gray-900);
  font-size: var(--p-fs);
  line-height: var(--p-lh);
}

/* Com o e-mail desligado, as opções ficam visíveis mas inativas, para a
   pessoa saber o que vai religar. */
.notification-settings__secao:disabled .notification-settings__rotulo,
.notification-settings__secao:disabled .notification-settings__secao-titulo,
.notification-settings__secao--inativa > * {
  opacity: var(--botao-inativo-opacidade);
}

.notification-settings__secao:disabled .notification-settings__rotulo {
  cursor: default;
}

.form-check-input {
  flex-shrink: 0;
  cursor: pointer;
}

.notification-settings__aviso {
  position: fixed;
  top: 80px;
  left: 50%;
  z-index: 1050;
  max-width: 90%;
  transform: translateX(-50%);
}
</style>
