const { Given, When, Then } = require("@badeball/cypress-cucumber-preprocessor")
const CartPage = require("../../pages/CartPage")

const cartPage = new CartPage()
let cartProductName

// W05 - Adicionar produto ao carrinho
Given ("O usuário está na página inicial", () => {
    cy.visit('')
})

When ("O usuário clicar em adicionar um produto ao carrinho", () => {
    cartPage.firstProductName.invoke('text').then((name) => {
        cartProductName = name.trim()
    })
    cartPage.addFirstProductToCart()
})

When ("Clicar no botão para visitar o carrinho no modal", () => {
    cartPage.goToCart()
})

Then ("O produto adicionado aparece no carrinho", () => {
    cartPage.verifyProductInCart(cartProductName)
})

// W07 - Remover produto do carrinho
When ("Remover o produto do carrinho", () => {
    cartPage.removeFirstProduct()
})

Then ("O carrinho está vazio", () => {
    cartPage.verifyCartIsEmpty()
})
