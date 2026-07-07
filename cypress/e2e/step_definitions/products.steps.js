const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor")
const ProductsPage = require("../../pages/ProductsPage")

const productsPage = new ProductsPage()

// W04 - Busca de produto
Given('O usuário está na página de produtos', () => {
    cy.visit("/products")
})

When("Digita o produto desejado e clica no botão de pesquisar", () => {
    productsPage.searchProduct("dress")
})

Then("Os resultados exibidos são condizentes com o termo pesquisado", () => {
    productsPage.verifySearchResults()
})