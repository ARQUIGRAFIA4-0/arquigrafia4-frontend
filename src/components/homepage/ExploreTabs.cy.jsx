import ExploreTabs from "./ExploreTabs.vue";

function mountTabs(props = {}) {
  return cy.mount(ExploreTabs, { props }).then(({ wrapper }) => {
    cy.spy(wrapper.vm.$router, "push").as("push");
  });
}

describe("<ExploreTabs />", () => {
  it("renderiza as quatro abas e marca a ativa", () => {
    mountTabs({ active: "colecoes" });

    cy.get(".nav-link").should("have.length", 4);
    cy.get('[data-cy="explore-tab-colecoes"]')
      .should("have.class", "active")
      .and("have.attr", "aria-current", "page");
    cy.get('[data-cy="explore-tab-acervo"]')
      .should("not.have.class", "active")
      .and("not.have.attr", "aria-current");
  });

  it("navega para a rota da aba clicada", () => {
    mountTabs({ active: "acervo" });

    cy.get('[data-cy="explore-tab-rede"]').click();
    cy.get("@push").should("have.been.calledWith", "/explore/rede");

    cy.get('[data-cy="explore-tab-acervo"]').click();
    cy.get("@push").should("have.been.calledWith", "/explore/acervo/mosaic");
  });

  it("chama reselect em vez de navegar ao clicar na aba ativa", () => {
    const onReselect = cy.spy().as("reselect");
    mountTabs({ active: "colecoes", onReselect });

    cy.get('[data-cy="explore-tab-colecoes"]').click();
    cy.get("@reselect").should("have.been.calledOnceWith", "colecoes");
    cy.get("@push").should("not.have.been.called");
  });
});
