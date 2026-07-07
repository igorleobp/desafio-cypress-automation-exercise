Feature: Checkout E2E

  O usuário deve ser capaz de realizar o fluxo completo de compra

  @W06 @smoke @regression
  Scenario: Realizar checkout completo com pagamento
    Given O usuário está logado na página inicial
    When O usuário adiciona o primeiro produto ao carrinho
    And Vai ao carrinho pelo modal
    And Vai ao checkout
    And Preenche os dados de pagamento
    Then O pedido é confirmado com sucesso
