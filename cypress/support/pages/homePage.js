class HomePage {

  welcomeMessage() {
    return cy.contains('Bem Vindo');
  }

  loginValidation() {
    this.welcomeMessage().should('be.visible');
  }
}

export default new HomePage();