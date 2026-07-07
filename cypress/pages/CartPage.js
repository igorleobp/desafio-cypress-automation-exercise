const BasePage = require("./BasePage")

class CartPage extends BasePage {

    //Locators
    get productName() {
       return cy.get('.cart_description h4 a')
    }

    get checkoutButton() {
       return cy.get('a.check_out')
    }

    get removeProductButton() {
        return cy.get('a.cart_quantity_delete')
    }

    get emptyCartMessage() {
        return cy.contains('b', 'Cart is empty!')
    }

    //Actions
    verifyProductInCart(product) {
        this.productName.contains(product).should('exist')
        this.checkoutButton.should('be.visible')
    }

    removeFirstProduct() {
        this.removeProductButton.first().click()
    }

    verifyCartIsEmpty() {
        this.emptyCartMessage.should('be.visible')
    }



}

module.exports = CartPage