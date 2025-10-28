const { defineConfig } = require("cypress")

module.exports = defineConfig({
  e2e: {
    chromeWebSecurity: false,  // allow staging SSL issues
    pageLoadTimeout: 120000,   // wait up to 2 minutes
    baseUrl: "https://app.staging.grinds360.ie/admin",
    setupNodeEvents(on, config) {
      // node event listeners here
    },
  },
})
