describe('Funcionalidade Contato', () => {

  beforeEach(() => {
    cy.visit('index.html')
  }); 

  it('Deve preenchar formulario de contato com sucesso', () => {
    // Primeiro Teste
    cy.get('[name="name"]').type('Jansen Guanabara')
    cy.get('[name="email"]').type('janseng@gmail.com')
    cy.get('[name="subject"]').select('Sugestões')
    cy.get('[name="message"]').type('Gostaria de sugerir mais cursos de Cypress e com isso aprimorar minhas habilidades com esta ferramenta')
    cy.get('#btn-submit').click()
    cy.contains('Contato enviado com sucesso!').should('exist')
  })

  it('Deve validar mensagem de erro ao enviar sem preencher nome', () => {
    cy.get('[name="name"]').clear()
    cy.get('[name="email"]').type('janseng@gmail.com')
    cy.get('[name="subject"]').select('Sugestões')
    cy.get('[name="message"]').type('Gostaria de sugerir mais cursos de Cypress e com isso aprimorar minhas habilidades com esta ferramenta')
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should('contain', 'Por favor, preencha o campo Nome.')

  });

  it('Deve validar mensagem de erro ao enviar sem preencher email', () => {
    cy.get('[name="name"]').type('Jansen Guanabara')
    cy.get('[name="email"]').clear
    cy.get('[name="subject"]').select('Sugestões')
    cy.get('[name="message"]').type('Gostaria de sugerir mais cursos de Cypress e com isso aprimorar minhas habilidades com esta ferramenta')
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should('contain', 'Por favor, preencha o campo E-mail.')

  });

  it('Deve validar mensagem de erro ao enviar sem selecionar o assunto', () => {
    cy.get('[name="name"]').type('Jansen Guanabara')
    cy.get('[name="email"]').type('janseng@gmail.com')
    //cy.get('[name="subject"]').select('Sugestões')
    cy.get('[name="message"]').type('Gostaria de sugerir mais cursos de Cypress e com isso aprimorar minhas habilidades com esta ferramenta')
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should('contain', 'Por favor, selecione o Assunto.')

  });

  it('Deve validar mensagem de erro ao enviar sem a mensagem', () => {
    cy.get('[name="name"]').type('Jansen Guanabara')
    cy.get('[name="email"]').type('janseng@gmail.com')
    //cy.get('[name="subject"]').select('Sugestões')
    cy.get('[name="message"]').type('Gostaria de sugerir mais cursos de Cypress e com isso aprimorar minhas habilidades com esta ferramenta')
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should('contain', 'Por favor, selecione o Assunto.')

  });
  it('Deve validar mensagem de erro ao enviar sem a mensagem', () => {
    cy.get('[name="name"]').type('Jansen Guanabara')
    cy.get('[name="email"]').type('janseng@gmail.com')
    cy.get('[name="subject"]').select('Sugestões')
    cy.get('[name="message"]').clear()
    cy.get('#btn-submit').click()
    //cy.get('#alert-container').should('contain', 'Por favor, preencha o campo Mensagem.')
    cy.get('#btn-submit').click()
    cy.get('#alert-container').should('contain', 'Por favor, escreva sua Mensagem.')

  });
})
