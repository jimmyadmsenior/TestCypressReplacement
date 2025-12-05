describe('Testes E2E - SauceDemo', () => {
  // Executado antes de cada teste
  beforeEach(() => {
    cy.visit('https://www.saucedemo.com');
  });

  it('Teste 1: Deve fazer login com sucesso', () => {
    // Preencher o campo de usuário
    cy.get('[data-test="username"]').type('standard_user');
    
    // Preencher o campo de senha
    cy.get('[data-test="password"]').type('secret_sauce');
    
    // Clicar no botão de login
    cy.get('[data-test="login-button"]').click();
    
    // Verificar se foi redirecionado para a página de produtos
    cy.url().should('include', '/inventory.html');
    
    // Verificar se o título "Products" está visível
    cy.get('.title').should('contain.text', 'Products');
    
    // Capturar screenshot
    cy.screenshot('login-sucesso');
  });

  it('Teste 2: Deve exibir erro com credenciais inválidas', () => {
    // Preencher o campo de usuário com dados inválidos
    cy.get('[data-test="username"]').type('usuario_invalido');
    
    // Preencher o campo de senha com dados inválidos
    cy.get('[data-test="password"]').type('senha_errada');
    
    // Clicar no botão de login
    cy.get('[data-test="login-button"]').click();
    
    // Verificar se a mensagem de erro é exibida
    cy.get('[data-test="error"]').should('be.visible');
    cy.get('[data-test="error"]').should('contain.text', 'Username and password do not match any user in this service');
    
    // Capturar screenshot
    cy.screenshot('login-erro');
  });

  it('Teste 3: Deve adicionar produto ao carrinho', () => {
    // Primeiro, fazer login com credenciais válidas
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();
    
    // Verificar se chegou na página de produtos
    cy.url().should('include', '/inventory.html');
    
    // Adicionar o primeiro produto ao carrinho (Sauce Labs Backpack)
    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    
    // Verificar se o ícone do carrinho mostra "1" item
    cy.get('.shopping_cart_badge').should('contain.text', '1');
    
    // Clicar no ícone do carrinho
    cy.get('.shopping_cart_link').click();
    
    // Verificar se chegou na página do carrinho
    cy.url().should('include', '/cart.html');
    
    // Verificar se o produto está listado no carrinho
    cy.get('.cart_item').should('have.length', 1);
    cy.get('.inventory_item_name').should('contain.text', 'Sauce Labs Backpack');
    
    // Capturar screenshot
    cy.screenshot('carrinho');
  });
});