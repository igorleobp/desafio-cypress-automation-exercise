const BasePage = require("./BasePage")

class ContactPage extends BasePage {

    //Locators
    get nameField() {
        return cy.get('[data-qa="name"]')
    }

    get submitButton() {
        return cy.get('[data-qa="submit-button"]')
    }

    //Actions
    clickSubmit() {
        this.submitButton.click()
    }

    verifyRequiredFieldsInvalid() {
        cy.get(':invalid').should('exist')
    }
}

module.exports = ContactPage
