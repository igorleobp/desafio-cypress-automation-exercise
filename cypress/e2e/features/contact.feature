Feature: Validação de campos obrigatórios

  O formulário de contato deve validar campos obrigatórios antes de submeter

  @W08 @regression
  Scenario: Submeter formulário de contato sem preencher campos obrigatórios
    Given O usuário está na página de contato
    When O usuário clica em submeter sem preencher os campos
    Then O campo nome indica que é obrigatório
