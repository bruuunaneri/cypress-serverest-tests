class RegisterPage {

  inputName() {
    return cy.get('[data-testid="nome"]');
  }

  inputEmail() {
    return cy.get('[data-testid="email"]');
  }

  inputPassword() {
    return cy.get('[data-testid="password"]');
  }

  checkboxAdm() {
    return cy.get('[data-testid="checkbox"]');
  }

  btnCadastrar() {
    return cy.get('[data-testid="cadastrar"]');
  }

  message() {
    return cy.get('.alert');
  }

  visit() {
    cy.visit('https://front.serverest.dev/cadastrarusuarios');
  }

  register(name, email, password, isAdm = false) {
    this.inputName().type(name);
    this.inputEmail().type(email);
    this.inputPassword().type(password);

    if (isAdm) this.checkboxAdm().click();

    this.btnCadastrar().click();
  }
}

export default new RegisterPage();