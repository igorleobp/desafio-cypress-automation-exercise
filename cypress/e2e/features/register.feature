Feature: Criar uma conta no site Automation Exercise

    O usuário deve ser capaz de criar com sucesso uma conta desde que todos os campos obrigatorios sejam preenchidos
    
  @W01 @smoke @regression
  Scenario: Cadastro de um novo usuário com dados válidos
    Given O usuário está na página de login e cadastro
    When Preenche o formulário inicial com Name e Email e clica no botão Signup
    And Completa os detalhes da conta e confirma o cadastro
    Then A conta é criada com sucesso e a mensagem de confirmação é exibida