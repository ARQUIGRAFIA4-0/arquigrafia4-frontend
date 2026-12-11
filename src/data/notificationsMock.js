/**
 * Dados simulados da central de notificações.
 *
 * Usados enquanto o backend não expõe as rotas de notificação. O formato segue
 * o que o Laravel grava na tabela `notifications` (id, type, data, read_at,
 * created_at), para que a troca pela API real mexa só em
 * `services/notifications.js`.
 *
 * As pessoas, imagens e coletivos são os do banco local de desenvolvimento
 * (usuários teste, robinho e rafa), então os links abrem páginas reais. As
 * notificações em si são inventadas: nenhuma dessas ações gerou aviso de
 * verdade. Em outro banco, os links levam a "não encontrado".
 *
 * O formato de `data` de cada tipo ainda será fechado com o backend.
 */

const MINUTE = 60 * 1000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

// Datas relativas a "agora", para os grupos (Hoje, Últimos 7 dias,
// Anteriores) terem itens em qualquer dia em que a tela for aberta.
const ago = (ms) => new Date(Date.now() - ms).toISOString();

const USERS = {
  teste: { id: "01a23326-b4b1-71c6-9ebf-099828e3bb26", name: "teste", avatar_url: null },
  robinho: { id: "01a23326-e2de-71e4-a685-b637e87043f8", name: "robinho", avatar_url: null },
  rafa: { id: "01a25735-522b-732a-b536-69b18d20529b", name: "rafa", avatar_url: null },
};

const IMAGES = {
  // de teste
  red: { id: "01a241f5-4469-72db-a61a-2e263ac1f954", title: "red" },
  teste3: { id: "01a23328-360b-73c9-9dd6-6c8ccd130e87", title: "Minha imagem teste 3" },
  // de robinho
  rob: { id: "01a25722-9465-71d9-9938-af11ea1a4a35", title: "rob" },
  abaa: { id: "01a2332e-f53d-72d8-aba0-4c7cee0ba992", title: "abaa" },
  gfdsfdsg: { id: "01a25722-e710-73c1-818a-a5e7fa2a2942", title: "gfdsfdsg" },
  // de robinho, no coletivo "cole cole", já excluída
  testeBb: { id: "01a25722-33eb-73cb-8f12-ff146400559b", title: "teste bb" },
  // de rafa
  tttt: { id: "01a25757-40cf-709e-8575-0a0422bc4a60", title: "tttt" },
};

const COLLECTIVES = {
  coleCole: { id: "01a23329-73f0-72c0-9780-3a267565c659", name: "cole cole" },
  teste2: { id: "01a2332f-ec36-73f9-a085-d1b1ffa8df1c", name: "teste 2" },
};

const suggestion = (status) => ({ id: null, status });

/**
 * Monta uma notificação. `readAgo` ausente = não lida.
 */
const notification = (id, type, { createdAgo, readAgo }, data) => ({
  id: `mock-notification-${id}`,
  type,
  read_at: readAgo === undefined ? null : ago(readAgo),
  created_at: ago(createdAgo),
  data,
});

// O que cada um dos três usuários recebe. Cada lista tem não lidas, itens nos
// três grupos de data e tipos diferentes, para dar para ver tudo logando com
// qualquer um deles.
const SCENARIOS = {
  // admin de "cole cole" e de "teste 2"
  [USERS.teste.id]: () => [
    notification("teste-01", "collective_join_request.created", { createdAgo: 8 * MINUTE }, {
      actor: USERS.rafa,
      collective: COLLECTIVES.coleCole,
    }),
    notification("teste-02", "image_suggestion.created", { createdAgo: 40 * MINUTE }, {
      actor: USERS.robinho,
      image: IMAGES.red,
      suggestion: suggestion("pending"),
    }),
    notification("teste-03", "image_suggestion.reviewed", { createdAgo: 3 * HOUR }, {
      actor: USERS.robinho,
      image: IMAGES.abaa,
      suggestion: suggestion("accepted"),
    }),
    notification("teste-04", "collective_join_request.created", { createdAgo: 2 * DAY, readAgo: 2 * DAY }, {
      actor: USERS.robinho,
      collective: COLLECTIVES.teste2,
    }),
    notification("teste-08", "image_comment.created", { createdAgo: 1 * DAY, readAgo: 20 * HOUR }, {
      actor: USERS.robinho,
      image: IMAGES.teste3,
    }),
    notification("teste-05", "image_suggestion.reviewed", { createdAgo: 4 * DAY, readAgo: 3 * DAY }, {
      actor: USERS.rafa,
      image: IMAGES.tttt,
      suggestion: suggestion("rejected"),
    }),
    notification("teste-06", "image_suggestion.created", { createdAgo: 12 * DAY, readAgo: 11 * DAY }, {
      actor: USERS.rafa,
      image: IMAGES.teste3,
      suggestion: suggestion("pending"),
    }),
    notification("teste-07", "image_suggestion.reviewed", { createdAgo: 25 * DAY, readAgo: 20 * DAY }, {
      actor: USERS.robinho,
      image: IMAGES.rob,
      suggestion: suggestion("partially_accepted"),
    }),
  ],

  // membro de "cole cole"
  [USERS.robinho.id]: () => [
    notification("robinho-01", "image.deleted", { createdAgo: 20 * MINUTE }, {
      actor: USERS.teste,
      image: IMAGES.testeBb,
      collective: COLLECTIVES.coleCole,
    }),
    notification("robinho-08", "image_comment.created", { createdAgo: 1 * HOUR }, {
      actor: USERS.rafa,
      image: IMAGES.rob,
    }),
    notification("robinho-02", "image_suggestion.created", { createdAgo: 3 * HOUR }, {
      actor: USERS.teste,
      image: IMAGES.abaa,
      suggestion: suggestion("pending"),
    }),
    notification("robinho-03", "collective_member.promoted", { createdAgo: 5 * HOUR }, {
      actor: USERS.teste,
      collective: COLLECTIVES.coleCole,
    }),
    notification("robinho-04", "image_suggestion.reviewed", { createdAgo: 2 * DAY, readAgo: 2 * DAY }, {
      actor: USERS.teste,
      image: IMAGES.red,
      suggestion: suggestion("partially_accepted"),
    }),
    notification("robinho-05", "collective_join_request.reviewed", { createdAgo: 5 * DAY, readAgo: 5 * DAY }, {
      actor: USERS.teste,
      collective: COLLECTIVES.teste2,
      join_request: { status: "approved" },
    }),
    notification("robinho-06", "collective_member.demoted", { createdAgo: 10 * DAY, readAgo: 9 * DAY }, {
      actor: USERS.teste,
      collective: COLLECTIVES.coleCole,
    }),
    notification("robinho-07", "image_suggestion.created", { createdAgo: 25 * DAY, readAgo: 24 * DAY }, {
      actor: USERS.rafa,
      image: IMAGES.rob,
      suggestion: suggestion("pending"),
    }),
  ],

  // já participou de "cole cole"
  [USERS.rafa.id]: () => [
    notification("rafa-01", "collective_member.removed", { createdAgo: 30 * MINUTE }, {
      actor: USERS.teste,
      collective: COLLECTIVES.coleCole,
    }),
    notification("rafa-02", "image_suggestion.created", { createdAgo: 2 * HOUR }, {
      actor: USERS.teste,
      image: IMAGES.tttt,
      suggestion: suggestion("pending"),
    }),
    notification("rafa-03", "collective_join_request.reviewed", { createdAgo: 6 * HOUR }, {
      actor: USERS.teste,
      collective: COLLECTIVES.teste2,
      join_request: { status: "rejected" },
    }),
    notification("rafa-04", "image_suggestion.reviewed", { createdAgo: 3 * DAY, readAgo: 3 * DAY }, {
      actor: USERS.teste,
      image: IMAGES.teste3,
      suggestion: suggestion("rejected"),
    }),
    notification("rafa-07", "image_comment.created", { createdAgo: 4 * DAY, readAgo: 4 * DAY }, {
      actor: USERS.robinho,
      image: IMAGES.tttt,
    }),
    notification("rafa-05", "collective_join_request.reviewed", { createdAgo: 6 * DAY, readAgo: 6 * DAY }, {
      actor: USERS.teste,
      collective: COLLECTIVES.coleCole,
      join_request: { status: "approved" },
    }),
    notification("rafa-06", "image_suggestion.reviewed", { createdAgo: 12 * DAY, readAgo: 12 * DAY }, {
      actor: USERS.robinho,
      image: IMAGES.gfdsfdsg,
      suggestion: suggestion("accepted"),
    }),
  ],
};

/**
 * Notificações simuladas de quem está logado. Para qualquer outro usuário,
 * usa as do "teste".
 */
export function createMockNotifications(userId) {
  const scenario = SCENARIOS[userId] || SCENARIOS[USERS.teste.id];
  return scenario();
}

/**
 * Preferências de e-mail simuladas: o interruptor geral e os dois avisos que
 * podem ser desligados. Os demais não têm opção. Os nomes das chaves ainda
 * precisam ser combinados com o backend (ver `services/notifications.js`).
 */
export function createMockPreferences() {
  return {
    email_enabled: true,
    email: {
      image_comment_created: true,
      image_suggestion_created: true,
    },
  };
}
