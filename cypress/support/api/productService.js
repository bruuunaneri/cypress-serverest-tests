class ProductService {

  createProduct(payload, token) {
    return cy.request({
      method: 'POST',
      url: '/produtos',
      headers: { Authorization: token },
      body: payload,
      failOnStatusCode: false
    });
  }

  listProducts() {
    return cy.request({
      method: 'GET',
      url: '/produtos'
    });
  }
}

export default new ProductService();