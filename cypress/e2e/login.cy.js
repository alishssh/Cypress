
Cypress.on('uncaught:exception', (err, runnable) => {
  
  return false
})

describe('Login Test', () => {
  const LOGIN_PAGE = 'https://app.staging.grinds360.ie/admin/login/'
  const HOME_PAGE = 'https://app.staging.grinds360.ie/admin/reports/main'
  const USERNAME = 'first.admin'
  const PASSWORD = 'Hiup@123'

  it('logs in with valid credentials', () => {
    
    cy.visit(LOGIN_PAGE, { timeout: 120000 })
    cy.log('Opened login page...')

    
    cy.get('input[name="userId"]', { timeout: 10000 })
      .should('be.visible')
      .type(USERNAME, { delay: 200 })

    
    cy.get('input[name="password"]', { timeout: 10000 })
      .should('be.visible')
      .type(PASSWORD, { delay: 200 })

    
    cy.get('button.btn.login-btn', { timeout: 10000 })
      .should('be.visible')
      .click()
    cy.log('Clicked Sign In button ✅')

  
    cy.url({ timeout: 30000 }).should('include', '/reports/main')
    cy.log('Landing on home screen ✅')
  })
})
