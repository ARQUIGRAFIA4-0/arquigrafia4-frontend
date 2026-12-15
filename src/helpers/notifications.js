/**
 * Regras de apresentação da central de notificações: o texto de cada tipo,
 * o destino do clique e o agrupamento por data.
 *
 * Um tipo novo entra aqui (em NOTIFICATION_TYPES). Tipos desconhecidos usam um
 * texto genérico e não têm link, então uma notificação nova vinda do backend
 * antes do front ser atualizado não quebra a lista.
 *
 * `request: true` marca as notificações que pedem uma ação de quem recebe
 * (aceitar um pedido, revisar uma sugestão): elas aparecem em "Requisições".
 *
 * Fora desta etapa (o time ainda vai rever): coletivo excluído e denúncias.
 * O backend já envia "collective.deleted"; por decisão do time ele não tem
 * entrada aqui e aparece com o texto genérico.
 */

const SUGGESTION_STATUS = {
  accepted: { verb: "aceitou", label: "Aceita", tone: "positivo" },
  partially_accepted: {
    verb: "aceitou em parte",
    label: "Aceita em parte",
    tone: "parcial",
  },
  rejected: { verb: "recusou", label: "Recusada", tone: "negativo" },
};

const JOIN_REQUEST_STATUS = {
  approved: { verb: "aceitou", label: "Aceito", tone: "positivo" },
  rejected: { verb: "recusou", label: "Recusado", tone: "negativo" },
};

const imageSuggestionsRoute = (data) =>
  data?.image?.id
    ? { name: "image-detail-sugestoes", params: { id: data.image.id } }
    : null;

// A página do coletivo ainda não abre direto numa aba (ex.: Solicitações),
// então o link leva para a página do coletivo.
const collectiveRoute = (data) =>
  data?.collective?.id
    ? { name: "collective-detail", params: { id: data.collective.id } }
    : null;

// O que foi excluído não tem mais página para abrir.
const noRoute = () => null;

const actorName = (data) => data?.actor?.name || "Alguém";
const imageTitle = (data) => data?.image?.title || "sem título";
const collectiveName = (data) => data?.collective?.name || "sem nome";

// Cada tipo devolve o texto em partes ({ text, strong }), para o template
// destacar nomes sem usar v-html.
const NOTIFICATION_TYPES = {
  "image_suggestion.created": {
    icon: "pencil-square",
    request: true,
    parts: (data) => [
      { text: actorName(data), strong: true },
      { text: " sugeriu alterações nos dados da imagem " },
      { text: imageTitle(data), strong: true },
    ],
    to: imageSuggestionsRoute,
  },
  "image_suggestion.reviewed": {
    icon: "check2-square",
    parts: (data) => {
      const status = SUGGESTION_STATUS[data?.suggestion?.status];
      return [
        { text: actorName(data), strong: true },
        { text: ` ${status?.verb || "revisou"} sua sugestão na imagem ` },
        { text: imageTitle(data), strong: true },
      ];
    },
    to: imageSuggestionsRoute,
    status: (data) => SUGGESTION_STATUS[data?.suggestion?.status] || null,
  },

  "image_comment.created": {
    icon: "chat-left-text",
    parts: (data) => [
      { text: actorName(data), strong: true },
      { text: " comentou na sua imagem " },
      { text: imageTitle(data), strong: true },
    ],
    to: (data) =>
      data?.image?.id
        ? { name: "image-detail-comentarios", params: { id: data.image.id } }
        : null,
  },

  "image.deleted": {
    icon: "trash3",
    parts: (data) => [
      { text: actorName(data), strong: true },
      { text: " excluiu sua imagem " },
      { text: imageTitle(data), strong: true },
      ...(data?.collective?.name
        ? [{ text: " do coletivo " }, { text: collectiveName(data), strong: true }]
        : []),
    ],
    to: noRoute,
  },

  // A imagem continua no site, só saiu do coletivo: o link abre a imagem.
  "image.removed_from_collective": {
    icon: "folder-minus",
    parts: (data) => [
      { text: actorName(data), strong: true },
      { text: " tirou sua imagem " },
      { text: imageTitle(data), strong: true },
      { text: " do coletivo " },
      { text: collectiveName(data), strong: true },
    ],
    to: (data) =>
      data?.image?.id
        ? { name: "image-detail-dados", params: { id: data.image.id } }
        : null,
  },

  "collective_join_request.created": {
    icon: "person-plus",
    request: true,
    parts: (data) => [
      { text: actorName(data), strong: true },
      { text: " pediu para participar do coletivo " },
      { text: collectiveName(data), strong: true },
    ],
    to: collectiveRoute,
  },

  "collective_join_request.reviewed": {
    icon: "people",
    parts: (data) => {
      const status = JOIN_REQUEST_STATUS[data?.join_request?.status];
      return [
        { text: actorName(data), strong: true },
        { text: ` ${status?.verb || "respondeu"} seu pedido para participar do coletivo ` },
        { text: collectiveName(data), strong: true },
      ];
    },
    to: collectiveRoute,
    status: (data) => JOIN_REQUEST_STATUS[data?.join_request?.status] || null,
  },

  "collective_member.promoted": {
    icon: "shield-check",
    parts: (data) => [
      { text: actorName(data), strong: true },
      { text: " tornou você administrador(a) do coletivo " },
      { text: collectiveName(data), strong: true },
    ],
    to: collectiveRoute,
  },

  "collective_member.demoted": {
    icon: "shield-minus",
    parts: (data) => [
      { text: actorName(data), strong: true },
      { text: " tirou sua função de administrador(a) do coletivo " },
      { text: collectiveName(data), strong: true },
    ],
    to: collectiveRoute,
  },

  "collective_member.removed": {
    icon: "person-dash",
    parts: (data) => [
      { text: actorName(data), strong: true },
      { text: " removeu você do coletivo " },
      { text: collectiveName(data), strong: true },
    ],
    to: collectiveRoute,
  },
};

const UNKNOWN_TYPE = {
  icon: "bell",
  parts: () => [{ text: "Você tem uma nova notificação." }],
  to: () => null,
};

/**
 * Tudo o que a lista precisa para mostrar uma notificação.
 */
export function describeNotification(notification) {
  const definition = NOTIFICATION_TYPES[notification?.type] || UNKNOWN_TYPE;
  const data = notification?.data || {};

  return {
    actor: data.actor || null,
    icon: definition.icon,
    parts: definition.parts(data),
    to: definition.to(data),
    status: definition.status ? definition.status(data) : null,
  };
}

/**
 * Se a notificação pede uma ação de quem recebe (aba "Requisições").
 */
export function isRequestNotification(notification) {
  return Boolean(NOTIFICATION_TYPES[notification?.type]?.request);
}

/**
 * Texto corrido da notificação (para aria-label e afins).
 */
export function notificationPlainText(description) {
  return description.parts.map((part) => part.text).join("");
}

const startOfDay = (date) =>
  new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();

const GROUPS = [
  { id: "today", label: "Hoje" },
  { id: "week", label: "Últimos 7 dias" },
  { id: "older", label: "Anteriores" },
];

/**
 * Separa as notificações (já ordenadas) em Hoje, Últimos 7 dias e Anteriores.
 * Grupos vazios não aparecem.
 */
export function groupNotificationsByDate(notifications, now = new Date()) {
  const today = startOfDay(now);
  const weekAgo = today - 6 * 24 * 60 * 60 * 1000;

  const groupOf = (notification) => {
    const day = startOfDay(new Date(notification.created_at));
    if (day >= today) return "today";
    if (day >= weekAgo) return "week";
    return "older";
  };

  return GROUPS.map((group) => ({
    ...group,
    items: notifications.filter((n) => groupOf(n) === group.id),
  })).filter((group) => group.items.length > 0);
}
