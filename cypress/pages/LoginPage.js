const BasePage = require("./BasePage")

class LoginPage extends BasePage{
    // Locators
    get emailField() {
        return cy.get('[data-qa="login-email"]')
    }

    get passwordField() {
        return cy.get('[data-qa="login-password"]')
    }

    get loginButton() {
        return cy.get('[data-qa="login-button"]')
    }

    get credentialError() {
        return cy.contains("p", "Your email or password is incorrect!")
    }

    

    // Actions
    fillEmail(email) {
        this.emailField.type(email)
    }

    fillPassword(password) {
        this.passwordField.type(password)
    }

    clickLoginButton() {
        this.loginButton.click()
    }

    verifyCredentialError() {
        this.credentialError.should("be.visible")
    }


    //Actions combinadas
    login(email, password) {
        //action para preencher dados de login
        this.fillEmail(email)
        this.fillPassword(password)
        this.clickLoginButton()
    }

}

module.exports = LoginPage