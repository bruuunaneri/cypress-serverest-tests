import UserService from '../../support/api/userService';
import LoginService from '../../support/api/loginService';
import ProductService from '../../support/api/productService';

describe('API Test - Serverest', () => {

  const dinamicEmail = `user_${Date.now()}@qa.com`;
  const password = "1234";

  // 🔥 1) CENARIO: Create user with success
  it('Should create an user with success', () => {

    const payload = {
      nome: "Bruna QA",
      email: dinamicEmail,
      senha: password,
      administrador: "true"
    };

    UserService.createUser(payload).then(res => {
      expect(res.status).to.eq(201);
      expect(res.body.message).to.eq("Cadastro realizado com sucesso");
    });
  });


  // 🔥 2) CENARIO: Login with valid user
  it('Should login with valid user', () => {

    LoginService.logar(dinamicEmail, password).then(res => {
      expect(res.status).to.eq(200);
      expect(res.body.message).to.eq("Login realizado com sucesso");
      expect(res.body.authorization).to.exist;
    });
  });


  // 🔥 3) CENARIO: Register product with users token
  it('Should register a product with users token', () => {

    LoginService.logar(dinamicEmail, password).then(res => {

      const token = res.body.authorization;

      const productPayload = {
        nome: "Notebook Gamer QA",
        preco: 5500,
        descricao: "Produto automatizado",
        quantidade: 10
      };

      ProductService.createProduct(productPayload, token).then(response => {

        expect(response.status).to.eq(201);
        expect(response.body.message).to.eq("Cadastro realizado com sucesso");
        expect(response.body._id).to.exist;
      });
    });
  });

});