import 'cypress-iframe';

Cypress.Commands.add('login', () => {
  cy.visit('https://app.staging.grinds360.ie/admin/login')
  cy.get('input[name="userId"]').should('be.visible').type('first.admin')
  cy.get('input[name="password"]').should('be.visible').type('Hiup@123')
  cy.get('button.btn.login-btn').click()
  cy.url().should('include', '/admin/reports/main')
  cy.log('✅ Logged in successfully')
})



// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })
// Custom command to get iframe body

Cypress.Commands.add('getIframeBody', (iframeSelector) => {
  return cy
    .get(iframeSelector)
    .its('0.contentDocument.body')
    .should('not.be.empty')
    .then(cy.wrap);
});
