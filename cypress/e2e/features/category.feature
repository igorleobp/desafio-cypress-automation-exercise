Feature: Navegação por categoria

  O usuário deve ser capaz de navegar pelos produtos através das categorias

  @W09 @regression
  Scenario: Navegar para categoria Kids - Tops & Shirts
    Given O usuário está na página inicial
    When O usuário clica na categoria Kids
    And Clica na subcategoria Tops & Shirts
    Then Os produtos da categoria Kids - Tops & Shirts são exibidos
