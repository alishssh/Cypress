const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    baseUrl: "https://app.staging.grinds360.ie",
    chromeWebSecurity: false,
    pageLoadTimeout: 120000,
    reporter: "mochawesome",
    reporterOptions: {
      reportDir: "cypress/reports",
      overwrite: false,
      html: true,
      json: true,
    },
    setupNodeEvents(on, config) {
      // implement node event listeners here if needed
    },
    baseUrl: "https://app.staging.grinds360.ie/admin/login/",
    specPattern: "cypress/e2e/**/*.cy.js"
  },
  reporter: "mochawesome",
  reporterOptions: {
    reportDir: "cypress/reports",
    overwrite: false,
    html: false,
    json: true
  }
});
