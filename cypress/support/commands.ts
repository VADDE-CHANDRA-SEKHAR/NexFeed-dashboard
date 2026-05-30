// Custom Cypress commands
Cypress.Commands.add("navigateTo", (section: string) => {
  cy.get(`[data-testid="nav-${section}"]`).click();
});

declare global {
  namespace Cypress {
    interface Chainable {
      navigateTo(section: string): Chainable<void>;
    }
  }
}

export {};
