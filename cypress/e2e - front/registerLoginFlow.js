import RegisterPage from '../../support/pages/registerPage';
import LoginPage from '../../support/pages/loginPage';
import HomePage from '../../support/pages/homePage';

describe('Entire Flow: Register + Login', () => {

  const name = 'Bruna Teste';
  const email = `bruna_${Date.now()}@qa.com`;
  const password = 'teste123';

  it('Should register and login successfully', () => {

    // 1️⃣ Access Cadastro page
    RegisterPage.visit();

    // 2️⃣ Register
    RegisterPage.register(same, email, password, false);

    // Validate success message
    RegisterPage.message()
      .should('be.visible')
      .and('contain', 'Cadastro realizado com sucesso');

    // 3️⃣ Access login page after register
    LoginPage.visit();

    // 4️⃣ Login with new user
    LoginPage.logar(email, password);

    // 5️⃣ Validate login
    HomePage.loginValidation();
  });

});