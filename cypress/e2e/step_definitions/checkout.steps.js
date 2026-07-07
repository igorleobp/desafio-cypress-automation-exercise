const { Given, When, Then, Before } = require("@badeball/cypress-cucumber-preprocessor")
const LoginPage = require("../../pages/LoginPage")
const CartPage = require("../../pages/CartPage")
const CheckoutPage = require("../../pages/CheckoutPage")
const PaymentPage = require("../../pages/PaymentPage")

const loginPage = new LoginPage()
const cartPage = new CartPage()
const checkoutPage = new CheckoutPage()
const paymentPage = new PaymentPage()

let user

Before(() => {
    cy.fixture("user").then((data) => {
        user = data
    })
})

// W06 - Checkout E2E
Given("O usuário está logado na página inicial", () => {
    cy.visit("/login")
    loginPage.login(user.email, user.password)
    loginPage.isLoggedIn()  
})

When("O usuário adiciona o primeiro produto ao carrinho", () => {
    cartPage.addFirstProductToCart()
})

When("Vai ao carrinho pelo modal", () => {
    cartPage.goToCart()
})

When("Vai ao checkout", () => {
    cartPage.checkoutButton.click()
    checkoutPage.goToCheckout()
})

When("Preenche os dados de pagamento", () => {
    paymentPage.fillPaymentCard(
        user.cardName,
        user.cardNumber,
        user.cardCvc,
        user.cardMonth,
        user.cardYear
    )
})

Then("O pedido é confirmado com sucesso", () => {
    paymentPage.verifyOrderPlaced()
})
