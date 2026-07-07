const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor")
const ContactPage = require("../../pages/ContactPage")

const contactPage = new ContactPage()

// W08 - Validação de campos obrigatórios
Given("O usuário está na página de contato", () => {
    cy.visit("/contact_us")
})

When("O usuário clica em submeter sem preencher os campos", () => {
    contactPage.clickSubmit()
})

Then("O campo nome indica que é obrigatório", () => {
    contactPage.verifyRequiredFieldsInvalid()
})
