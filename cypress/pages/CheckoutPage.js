const BasePage = require("./BasePage")

class CheckoutPage extends BasePage{
    
    //Locators
    get placeOrderButton(){
        return cy.get('a[href="/payment"]')
    }

    //Actions
    goToCheckout(){
        this.placeOrderButton.click()
    }
}

module.exports = CheckoutPage