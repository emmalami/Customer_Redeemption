describe("Smoke test", () => {
  it("loads the root route", () => {
    cy.visit('https://dps-customer-redemption.k8.isw.la/promo/nestle-test')
    
    cy.get('#root span.text-brand-text').should('have.text', 'Enter Code');
    cy.get('#root div:nth-child(1) > label.font-medium').should('have.text', 'Phone Number');
    cy.get('#root div:nth-child(2) > label.font-medium').should('have.text', 'Network');
    cy.get('#root div:nth-child(3) label.font-medium').should('have.text', 'Winning Code');
    cy.get('#root button.shadow').should('have.text', 'Let\'s Go');
    cy.get('#root input.rounded-l-none').click();
    cy.get('#root input.rounded-l-none').type('8067935224');
    cy.get('#root input.font-mono').click();
    cy.get('#root input.font-mono').type('TTTTTTTT');
    cy.get('#root button.shadow').click();
    cy.get('#root div.ml-3').should('be.visible');
  });
});
