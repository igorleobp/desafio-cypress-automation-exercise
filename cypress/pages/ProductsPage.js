const BasePage = require("./BasePage")

class ProductsPage extends BasePage{

    //Locators
    get searchField() {
        return cy.get('#search_product')
    }

    get searchButton() {
        return cy.get('#submit_search')
    }

    //Actions
    fillSearchField(word) {
        this.searchField.type(word)

    }

    clickSearchButton() {
        this.searchButton.click()
    }

    verifySearchResults() {
        cy.contains('h2', 'Searched Products').should('be.visible')
        cy.get('.productinfo p').contains(/dress/i).should('exist')
    }

    //Actions combinadas
    searchProduct(word) {
        this.fillSearchField(word)
        this.clickSearchButton()
    }

}

module.exports = ProductsPage