const BasePage = require("./BasePage")

class CategoryPage extends BasePage {

    //Locators
    get kidsCategory() {
        return cy.get('a[href="#Kids"]')
    }

    get topsAndShirtsSubcategory() {
        return cy.get('a[href="/category_products/5"]')
    }

    //Actions
    clickKidsCategory() {
        this.kidsCategory.click()
    }

    clickTopsAndShirts() {
        this.topsAndShirtsSubcategory.click()
    }

    verifyKidsTopsAndShirtsPage() {
        cy.contains('h2', 'Kids - Tops & Shirts Products').should('be.visible')
        cy.get('.productinfo').should('have.length.greaterThan', 0)
    }
}

module.exports = CategoryPage
