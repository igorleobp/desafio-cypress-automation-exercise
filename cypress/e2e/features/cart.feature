Feature: Adicionar produtos no carrinho

  O usuário deve ser capaz de adicionar e remover produtos no carrinho

  @W05 @smoke @regression
  Scenario: Adicionar produtos no carrinho
    Given O usuário está na página inicial
    When O usuário clicar em adicionar um produto ao carrinho
    And Clicar no botão para visitar o carrinho no modal
    Then O produto adicionado aparece no carrinho

  @W07 @regression
  Scenario: Remover produto do carrinho
    Given O usuário está na página inicial
    When O usuário clicar em adicionar um produto ao carrinho
    And Clicar no botão para visitar o carrinho no modal
    And Remover o produto do carrinho
    Then O carrinho está vazio
