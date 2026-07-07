const { When, Then, Before } = require("@badeball/cypress-cucumber-preprocessor")
const LoginPage = require("../../pages/LoginPage")

const loginPage = new LoginPage()
let user

Before(() => {
    cy.fixture("user").then((data) => {
        user = data
    })
})

// W02 - Credenciais Válidas
When ("Preenche os campos de email e senha com credencias válidas e clica em login", () => {
    loginPage.login(user.email, user.password)
})

Then ("O usuário é autenticado e o botão logout fica visível", () => {
    loginPage.isLoggedIn()
})

// W03 - Credenciais Inválidas
When ("Preenche email {string} e senha {string} inválidos e clica em login", (email, password) => {
    loginPage.login(email, password)
})

Then ("Uma mensagem de erro aparece e o usuário não é autenticado", () => {
    loginPage.verifyCredentialError()
})
