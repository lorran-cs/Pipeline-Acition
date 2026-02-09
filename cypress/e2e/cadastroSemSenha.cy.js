describe('Cadastro - sem senha', () => {
  it('não permite cadastro sem preencher senha', () => {
    cy.visit('https://automationpratice.com.br/register'); // Ajuste a URL se necessário

    cy.get('#user').type('Maria Souza');
    cy.get('#email').type('maria.souza@example.com');

    // Deixar o campo senha em branco e submeter
    cy.get('#btnRegister').click();

    // Não deve exibir mensagem de sucesso
    cy.get('#swal2-title').should('not.exist');

    // O campo senha permanece vazio
    cy.get('#password').should('have.value', '');

    // Continua na mesma página de cadastro
    cy.url().should('include', '/register');
  });
});
