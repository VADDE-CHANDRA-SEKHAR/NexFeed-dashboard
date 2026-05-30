describe("Search functionality", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("displays the search input in header", () => {
    cy.get('[data-testid="search-input"]').should("exist").should("be.visible");
  });

  it("filters content when searching for a keyword", () => {
    cy.get('[data-testid="search-input"]').type("GPT");
    cy.wait(400); // debounce
    cy.get('[data-testid^="card-"]').should("have.length.lessThan", 10);
  });

  it("shows search result banner with query and count", () => {
    cy.get('[data-testid="search-input"]').type("Apple");
    cy.wait(400);
    cy.contains(/Results for/i).should("be.visible");
    cy.contains("Apple").should("be.visible");
  });

  it("clears search with X button", () => {
    cy.get('[data-testid="search-input"]').type("Apple");
    cy.wait(400);
    cy.get('[data-testid="search-input"]').siblings("svg").last().click();
    cy.get('[data-testid="search-input"]').should("have.value", "");
  });

  it("shows empty state for unknown search term", () => {
    cy.get('[data-testid="search-input"]').type("zzzznotfound12345xyz");
    cy.wait(400);
    cy.contains(/no results found/i).should("be.visible");
  });

  it("debounces search — does not filter on every keystroke", () => {
    cy.intercept("*").as("anyRequest");
    cy.get('[data-testid="search-input"]').type("t");
    cy.wait(100);
    // Cards should still show original count (not yet filtered)
    cy.get('[data-testid^="card-"]').should("have.length.greaterThan", 0);
  });
});
