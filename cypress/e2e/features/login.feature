Feature: Login no site Automation Exercise
  
  O usuário deve ser capaz de fazer o login para inciar as compras

  O usuário deve receber uma mensagem de erro quando preencher um email ou senha inválidos. 

  @W02 @smoke @regression
  Scenario: Login - Credenciais válidas
    Given O usuário está na página de login e cadastro
    When Preenche os campos de email e senha com credencias válidas e clica em login
    Then O usuário é autenticado e o botão logout fica visível
    
  @W03 @regression
  Scenario Outline: Login - Credenciais inválidas
    Given O usuário está na página de login e cadastro
    When Preenche email "<email>" e senha "<password>" inválidos e clica em login
    Then Uma mensagem de erro aparece e o usuário não é autenticado

    Examples:
      | email               | password    |
      | wrong@test.com      | Test@1234   |
      | john_howard_test@test.com    | wrongpw |
