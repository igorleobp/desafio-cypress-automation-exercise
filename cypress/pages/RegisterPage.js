const BasePage = require("./BasePage")

class RegisterPage extends BasePage {

    //Locators
    get nameField(){
        return cy.get('[data-qa="signup-name"]')
    }

    get signUpEmailField(){
        return cy.get('[data-qa="signup-email"]')
    }

    get signUpButton(){
        return cy.get('[data-qa="signup-button"]')
    }

    get registerPasswordField(){
        return cy.get('[data-qa="password"]')
    }

    get firstNameField(){
        return cy.get('[data-qa="first_name"]')
    }

    get lastNameField(){
        return cy.get('[data-qa="last_name"]')
    }

    get addressField(){
        return cy.get('[data-qa="address"]')
    }

    get countryDropdown(){
        return cy.get('[data-qa="country"]')
    }

    get stateField(){
        return cy.get('[data-qa="state"]')
    }

    get cityField(){
        return cy.get('[data-qa="city"]')
    }

    get zipcodeField(){
        return cy.get('[data-qa="zipcode"]')
    }

    get mobileField(){
        return cy.get('[data-qa="mobile_number"]')
    }

    get createAccountButton(){
        return cy.get('[data-qa="create-account"]')
    }

    get successMessage(){
        return cy.get('[data-qa="account-created"]')
    }


    //Actions
    fillName(name){
        this.nameField.type(name)
    }

    fillSignUpEmail(email){
        this.signUpEmailField.type(email)
    }

    clickSignUpButton(){
        this.signUpButton.click()
    }

    fillPassword(password){
        this.registerPasswordField.type(password)
    }

    fillFirstName(firstName){
        this.firstNameField.type(firstName)
    }

    fillLastName(lastName){
        this.lastNameField.type(lastName)
    }

    fillAddress(address){
        this.addressField.type(address)
    }

    fillCountry(country){
        this.countryDropdown.select(country)
    }

    fillState(state){
        this.stateField.type(state)
    }

    fillCity(city) {
        this.cityField.type(city)
    }


    fillZipcode(zipcode){
        this.zipcodeField.type(zipcode)
    }

    fillMobile(mobile){
        this.mobileField.type(mobile)
    }

    clickCreateButton(){
        this.createAccountButton.click()
    }

    verifyAccountCreated(){
        cy.url().should("include", "/account_created")
        this.successMessage.should("be.visible")
    }

    //Actions combinadas

    signUp(name, email){
        this.fillName(name)
        this.fillSignUpEmail(email)
        this.clickSignUpButton()
    }

    fillAccountDetails(password, firstName, lastName, address, country, state, city, zipcode, mobile) {
        this.fillPassword(password)
        this.fillFirstName(firstName)
        this.fillLastName(lastName)
        this.fillAddress(address)
        this.fillCountry(country)
        this.fillState(state)
        this.fillCity(city)
        this.fillZipcode(zipcode)
        this.fillMobile(mobile)
        this.clickCreateButton()
    }

}

module.exports = RegisterPage