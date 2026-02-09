describe('Cadastro de Usuário', () => {
  it.only('Cadastro usuário com sucesso', () => {
    cy.visit('https://automationpratice.com.br/register'); // Ajuste a URL conforme necessário

    // Preencher os campos do formulário
    cy.get('#user').type('João Silva'); // Ajuste os seletores conforme o site
    cy.get('#email').type('joao.silva@example.com');
    cy.get('#password').type('senha123');

    // Submeter o formulário
    cy.get('#btnRegister').click();

    cy.get('#swal2-title').should('have.text', 'Cadastro realizado!'  )
        .should('be.visible');

    cy.get('#swal2-confirm').should ('have.text', 'Cadastro realizado!'  )
        .should('be.visible');
  });

});