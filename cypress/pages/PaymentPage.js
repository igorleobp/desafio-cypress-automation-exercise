const BasePage = require("./BasePage")

class PaymentPage extends BasePage{

    //Locators
    get nameOnCard() {
        return cy.get('[data-qa="name-on-card"]')
    }

    get cardNumber() {
        return cy.get('[data-qa="card-number"]')
    }

    get cvc() {
        return cy.get('[data-qa="cvc"]')
    }

    get expiryMonth() {
        return cy.get('[data-qa="expiry-month"]')
    }

    get expiryYear() {
        return cy.get('[data-qa="expiry-year"]')
    }

    get payButton() {
        return cy.get('[data-qa="pay-button"]')
    }

    //Actions
    fillNameOnCard(name){
        this.nameOnCard.type(name)
    }

    fillCardNumber(cardnumber){
        this.cardNumber.type(cardnumber)
    }

    fillCvc(cvc){
        this.cvc.type(cvc)
    }

    fillExpiryMonth(month){
        this.expiryMonth.type(month)
    }

    fillExpiryYear(year){
        this.expiryYear.type(year)
    }

    clickPayButton(){
        this.payButton.click()
    }

    //Actions combinadas
    fillPaymentCard(name,cardnumber,cvc,month,year){
        this.fillNameOnCard(name)
        this.fillCardNumber(cardnumber)
        this.fillCvc(cvc)
        this.fillExpiryMonth(month)
        this.fillExpiryYear(year)
        this.clickPayButton()
    }

    verifyOrderPlaced(){
        cy.url({ timeout: 10000 }).should("include", "/payment_done")
        cy.contains('[data-qa="order-placed"]', "Order Placed!").should("be.visible")
    }
}

module.exports = PaymentPage