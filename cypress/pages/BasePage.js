class BasePage {

    //Locator
    get logoutButton() {
        return cy.get('a[href="/logout"]')
    }

    get addedToCartModal() {
        return cy.get('.modal-content')
    }

    get continueShoppingButton() {
        return cy.get('.close-modal')
    }

    get viewCartButton() {
        return cy.get('.modal-content a[href="/view_cart"]')
    }

    get firstProductName() {
        return cy.get('.productinfo p').first()
    }

    get addProductToCart() {
        return cy.get('.add-to-cart')
    }

    //Actions
    isLoggedIn () {
        // Verifica se o usuário está logado
        cy.url().should("not.include", "/login")
        this.logoutButton.should("be.visible")
    }

    closeModal() {
        this.continueShoppingButton.click()
    }

    goToCart() {
        this.viewCartButton.click()
    }

    addFirstProductToCart() {
        this.addProductToCart.first().click()
    }

}

module.exports = BasePage
