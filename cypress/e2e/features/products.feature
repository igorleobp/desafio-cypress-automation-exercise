Feature: Busca de produtos

  O usuário deve ser capaz de realizar busca de produtos com sucesso

  @W04 @smoke @regression
  Scenario: Busca de produtos com sucesso
    Given O usuário está na página de produtos
    When Digita o produto desejado e clica no botão de pesquisar
    Then Os resultados exibidos são condizentes com o termo pesquisado


