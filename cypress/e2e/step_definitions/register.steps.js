const { Given, When, Then, Before } = require("@badeball/cypress-cucumber-preprocessor")
const RegisterPage = require("../../pages/RegisterPage")

const registerPage = new RegisterPage()
let testEmail
let userData

Before(() => {
  cy.fixture("user").then((data) => {
    userData = data
    testEmail = `user_${Date.now()}@test.com`
  })

})

// W01 - Cadastro de novo usuário
Given("O usuário está na página de login e cadastro", () => {
  cy.visit("/login")
})

When("Preenche o formulário inicial com Name e Email e clica no botão Signup", () =>{
    registerPage.signUp(userData.name, testEmail)
})

When("Completa os detalhes da conta e confirma o cadastro", () =>{
  registerPage.fillAccountDetails(userData.password, userData.firstName, userData.lastName, userData.address, userData.country, userData.state, userData.city, userData.zipcode,userData.mobile)
})

Then("A conta é criada com sucesso e a mensagem de confirmação é exibida", () =>{
  registerPage.verifyAccountCreated()
})