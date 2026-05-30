describe("Favorites functionality", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("favorites badge on sidebar shows correct count", () => {
    cy.get('[data-testid="nav-favorites"]').should("contain", "2");
  });

  it("clicking heart button on a card favorites it", () => {
    cy.get('[data-testid^="fav-btn-n2"]').first().click();
    cy.get('[data-testid="nav-favorites"]').should("contain", "3");
  });

  it("shows a toast notification on favorite", () => {
    cy.get('[data-testid^="fav-btn-n2"]').first().click();
    cy.get('[data-testid="toast"]').should("be.visible");
    cy.get('[data-testid="toast"]').should("contain", "favorites");
  });

  it("navigating to Favorites shows saved items", () => {
    cy.get('[data-testid="nav-favorites"]').click();
    cy.get('[data-testid^="card-"]').should("have.length.greaterThan", 0);
  });

  it("unfavoriting removes card from Favorites section", () => {
    cy.get('[data-testid="nav-favorites"]').click();
    cy.get('[data-testid^="card-"]').first().within(() => {
      cy.get('[data-testid^="fav-btn-"]').click();
    });
    cy.get('[data-testid^="card-"]').should("have.length.lessThan", 3);
  });

  it("empty Favorites section shows empty state message", () => {
    cy.get('[data-testid="nav-favorites"]').click();
    // Remove all favorites
    cy.get('[data-testid^="fav-btn-"]').each(($btn) => cy.wrap($btn).click());
    cy.contains(/no favorites yet/i).should("be.visible");
  });
});
