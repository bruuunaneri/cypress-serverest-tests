class LoginPage {

  inputEmail() {
    return cy.get('[data-testid="email"]');
  }

  inputPassword() {
    return cy.get('[data-testid="senha"]');
  }

  enterButton() {
    return cy.get('[data-testid="entrar"]');
  }

  errorMessage() {
    return cy.get('.alert');
  }

  visit() {
    cy.visit('https://front.serverest.dev/login');
  }

  logar(email, senha) {
    this.inputEmail().type(email);
    this.inputPassword().type(senha);
    this.enterButton().click();
  }
}

export default new LoginPage();