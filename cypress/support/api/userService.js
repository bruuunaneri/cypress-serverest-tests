class UserService {

  createUser(payload) {
    return cy.request({
      method: 'POST',
      url: '/usuarios',
      body: payload,
      failOnStatusCode: false
    });
  }

  listarUsers() {
    return cy.request({
      method: 'GET',
      url: '/usuarios'
    });
  }
}

export default new UserService();