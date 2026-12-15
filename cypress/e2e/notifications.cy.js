// Central de notificações (sino do cabeçalho) com a API simulada por
// cy.intercept: não precisa do backend rodando.
//
// Rode com o front de pé, por exemplo:
//   npx cypress run --spec cypress/e2e/notifications.cy.js --env APP_URL=http://localhost:5173

const APP_URL = Cypress.env("APP_URL") || "http://localhost:5173";
const API = "**/api";
const PER_PAGE = 20;

const actor = { id: 2, name: "Rafa", avatar_url: null };

function notification(n, overrides = {}) {
  return {
    id: `n-${n}`,
    type: "collective_member.promoted",
    data: {
      actor,
      collective: { id: 7, name: `Coletivo ${n}` },
    },
    read_at: null,
    // Uma por minuto, da mais nova para a mais antiga.
    created_at: new Date(Date.now() - n * 60 * 1000).toISOString(),
    ...overrides,
  };
}

function page(current, last, total, { unread = total } = {}) {
  const start = (current - 1) * PER_PAGE;
  const size = Math.min(PER_PAGE, total - start);
  return {
    data: Array.from({ length: size }, (_, i) => notification(start + i + 1)),
    unread_count: unread,
    meta: { current_page: current, last_page: last, per_page: PER_PAGE, total },
  };
}

function visitLoggedIn() {
  cy.visit(APP_URL, {
    onBeforeLoad(win) {
      win.localStorage.setItem("tokenType", "Bearer");
      win.localStorage.setItem("accessToken", "token-de-teste");
      win.localStorage.setItem(
        "loggedUser",
        JSON.stringify({
          id: 1,
          name: "Bob",
          email: "teste@email.com",
          email_verified_at: "2026-01-01T00:00:00.000000Z",
        }),
      );
    },
  });
}

const bell = () => cy.get(".notification-bell__botao");
const panelBody = () => cy.get(".notification-panel__corpo");
const listRequests = () => cy.get("@list.all");

describe("Central de notificações", () => {
  beforeEach(() => {
    // O resto da API responde vazio: o teste só olha o sino.
    cy.intercept(`${API}/**`, { statusCode: 200, body: { data: [] } });
  });

  it("mostra a lista, o contador e o tipo image.removed_from_collective", () => {
    cy.intercept("GET", `${API}/notifications*`, {
      data: [
        notification(1, {
          type: "image.removed_from_collective",
          data: {
            actor,
            image: { id: 42, title: "Casa de Vidro" },
            collective: { id: 7, name: "Modernismo" },
          },
        }),
        notification(2, { read_at: new Date().toISOString() }),
      ],
      unread_count: 1,
      meta: { current_page: 1, last_page: 1, per_page: PER_PAGE, total: 2 },
    }).as("list");

    visitLoggedIn();
    cy.wait("@list");
    bell().should("contain", "1");

    bell().click();
    cy.get(".notification-panel")
      .should("be.visible")
      .and("contain", "Rafa tirou sua imagem Casa de Vidro do coletivo Modernismo");
    // Tudo numa página só: nada de "Carregando..." no fim.
    cy.get(".notification-panel__mais").should("not.exist");
  });

  it("carrega a próxima página ao rolar até o fim (scroll infinito)", () => {
    cy.intercept("GET", `${API}/notifications*`, (req) => {
      const current = Number(req.query.page || 1);
      req.reply({ delay: 300, body: page(current, 2, 25) });
    }).as("list");

    visitLoggedIn();
    cy.wait("@list");
    bell().click();
    cy.wait("@list"); // recarga ao abrir

    cy.get(".notification-item").should("have.length", PER_PAGE);
    cy.get(".notification-panel__mais").should("contain", "Carregando...");

    panelBody().scrollTo("bottom");
    cy.wait("@list").its("request.query.page").should("eq", "2");

    cy.get(".notification-item").should("have.length", 25);
    cy.get(".notification-panel__mais").should("not.exist");
    listRequests().should("have.length", 3);
  });

  it("se a próxima página falha, para e oferece tentar de novo", () => {
    let failNextPage = true;
    cy.intercept("GET", `${API}/notifications*`, (req) => {
      const current = Number(req.query.page || 1);
      if (current === 2 && failNextPage) {
        failNextPage = false;
        req.reply({ statusCode: 500, body: {} });
        return;
      }
      req.reply(page(current, 2, 25));
    }).as("list");

    visitLoggedIn();
    cy.wait("@list");
    bell().click();
    cy.wait("@list");

    panelBody().scrollTo("bottom");
    cy.wait("@list").its("response.statusCode").should("eq", 500);
    cy.get(".notification-panel__mais")
      .should("contain", "Não foi possível carregar mais notificações.")
      .and("contain", "Tentar novamente");

    // Com o fim da lista à vista, o erro não vira um laço de requisições.
    cy.wait(1500);
    listRequests().should("have.length", 3);

    cy.contains(".notification-panel__mais button", "Tentar novamente").click();
    cy.wait("@list").its("response.statusCode").should("eq", 200);
    cy.get(".notification-item").should("have.length", 25);
  });

  it("no filtro com poucos itens, continua carregando até acabar", () => {
    // Página 1 sem requisições; a página 2 tem uma.
    cy.intercept("GET", `${API}/notifications*`, (req) => {
      const current = Number(req.query.page || 1);
      const body = page(current, 2, 25);
      if (current === 2) {
        body.data[0] = notification(21, {
          type: "image_suggestion.created",
          data: { actor, image: { id: 42, title: "Casa de Vidro" } },
        });
      }
      req.reply(body);
    }).as("list");

    visitLoggedIn();
    cy.wait("@list");
    bell().click();
    cy.wait("@list");

    cy.contains(".notification-panel__filtro", "Requisições").click();
    cy.wait("@list").its("request.query.page").should("eq", "2");
    cy.get(".notification-panel").should("contain", "sugeriu alterações nos dados da imagem");
    cy.get(".notification-panel__mais").should("not.exist");
  });

  it("atualiza a cada 60 segundos com a sessão válida", () => {
    cy.clock(Date.now(), ["setInterval", "clearInterval"]);
    cy.intercept("GET", `${API}/notifications*`, page(1, 1, 3)).as("list");

    visitLoggedIn();
    cy.wait("@list");
    cy.tick(60 * 1000);
    cy.wait("@list");
    listRequests().should("have.length", 2);
  });

  it("com o token vencido (401), não atualiza mais em segundo plano", () => {
    cy.clock(Date.now(), ["setInterval", "clearInterval"]);
    cy.intercept("GET", `${API}/notifications*`, {
      statusCode: 401,
      body: { message: "Unauthenticated." },
    }).as("list");

    visitLoggedIn();
    cy.wait("@list");
    cy.tick(60 * 1000);
    cy.tick(60 * 1000);
    cy.wait(500);
    listRequests().should("have.length", 1);
  });
});
