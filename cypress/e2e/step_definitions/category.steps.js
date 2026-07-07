const { When, Then } = require("@badeball/cypress-cucumber-preprocessor")
const CategoryPage = require("../../pages/CategoryPage")

const categoryPage = new CategoryPage()

// W09 - Navegação por categoria
When("O usuário clica na categoria Kids", () => {
    categoryPage.clickKidsCategory()
})

When("Clica na subcategoria Tops & Shirts", () => {
    categoryPage.clickTopsAndShirts()
})

Then("Os produtos da categoria Kids - Tops & Shirts são exibidos", () => {
    categoryPage.verifyKidsTopsAndShirtsPage()
})
