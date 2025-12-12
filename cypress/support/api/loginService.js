class LoginService {

  logar(email, password) {
    return cy.request({
      method: 'POST',
      url: '/login',
      body: { email, password: password },
      failOnStatusCode: false
    });
  }
}

export default new LoginService();