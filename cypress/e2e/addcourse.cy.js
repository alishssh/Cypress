
//Get Iframe Body

Cypress.Commands.add('getIframeBody', (iframeSelector) => {
  return cy
    .get(iframeSelector, { timeout: 20000 })
    .should('be.visible')
    .its('0.contentDocument.body', { log: false })
    .should('not.be.empty')
    .then(cy.wrap);
});

import 'cypress-iframe';

// Ignore app-side JS errors to prevent Cypress test failure

Cypress.on('uncaught:exception', (err, runnable) => {
  console.warn('Ignoring uncaught exception:', err.message);
  return false;
});

describe('Add New Course Flow', () => {

    //Using Login session

  beforeEach(() => {
    cy.session('loginSession', () => {
      const LOGIN_PAGE = 'https://app.staging.grinds360.ie/admin/login/';
      const USERNAME = 'first.admin';
      const PASSWORD = 'Hiup@123';

     
      cy.visit(LOGIN_PAGE);
      cy.get('input[name="userId"]', { timeout: 10000 }).should('be.visible').type(USERNAME);
      cy.get('input[name="password"]', { timeout: 10000 }).should('be.visible').type(PASSWORD);
      cy.get('button.btn.login-btn', { timeout: 10000 }).should('be.visible').click();

      
      cy.url({ timeout: 30000 }).should('include', '/admin/reports/main');
    });
  });


  it('Adds a new course successfully', () => {

    // Restore session 
    cy.visit('https://app.staging.grinds360.ie/admin/all-courses', { timeout: 30000 });
    cy.url({ timeout: 20000 }).should('include', '/admin/all-courses');

    
    cy.get('body').then(($body) => {
      if ($body.text().includes('Login')) {
        throw new Error('⚠️ Login session not valid. Please re-login.');
      }
    });

    
    cy.get('.admin-header, .courses-table, button', { timeout: 20000 }).should('be.visible');
    cy.contains('Add New', { timeout: 15000 }).scrollIntoView().should('be.visible').click();

    
    cy.url({ timeout: 20000 }).should('include', '/addcourse');

    
    cy.get('input[name="course_name"]').type('Cypress Automation for Beginners');
    cy.get('input.react-tagsinput-input').type('CAFB2025{enter}');

    
    cy.get('iframe[id^="tiny-react_"]').should('exist');
    cy.getIframeBody('iframe[id^="tiny-react_"]').clear().type('This is my course description.');

    
    cy.get('label[for="image"]').selectFile('C:/Users/SWIFT/Pictures/Pinterest/cypress.png', { force: true });

    
    cy.get('select[name="template"]').select('Rich Text');
    cy.wait(3000);

    // ✅ Fix for TinyMCE content using its API

    cy.window().then((win) => {
      const waitForEditor = () => {
        return new Cypress.Promise((resolve) => {
          const checkEditor = () => {
            if (win.tinyMCE && win.tinyMCE.activeEditor) {
              resolve(win.tinyMCE.activeEditor);
            } else {
              setTimeout(checkEditor, 500);
            }
          };
          checkEditor();
        });
      };

      waitForEditor().then((editor) => {
        editor.setContent('This is a test content for the course.');
      });
    });

    
    cy.get('input[name="duration"]').type('30');
    cy.get('select[name="learningtopic"]').select('Rich Text');
    cy.get('select[name="subsection_name"]').select('Rich Text 1');
    cy.get('select[name="category"]').select('Rich Text 2');
    cy.get('input[name="only_for_free_users"]').check();

    
    cy.get('#publish', { timeout: 20000 }).should('be.visible').click();
    cy.contains('Course added successfully', { timeout: 20000 }).should('be.visible');
  });
});
