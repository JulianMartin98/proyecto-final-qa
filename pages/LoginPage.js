// Clase LoginPage: representa la página "Signup / Login"
class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.getByTestId('login-email');
    this.passInput = page.getByTestId('login-password');
    this.loginBtn = page.getByTestId('login-button');
    this.signupNameInput = page.getByTestId('signup-name');
    this.signupEmailInput = page.getByTestId('signup-email');
    this.signupBtn = page.getByTestId('signup-button');
    this.usuarioLogueado = page.getByText('Logged in as');
  }

  async goto() {
    await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
  }

  async login(email, pass) {
    await this.emailInput.fill(email);
    await this.passInput.fill(pass);
    await this.loginBtn.click();
    await this.usuarioLogueado.waitFor();
  }

  // Primer paso del registro: nombre y email
  async iniciarRegistro(nombre, email) {
    await this.signupNameInput.fill(nombre);
    await this.signupEmailInput.fill(email);
    await this.signupBtn.click();
  }
}

module.exports = { LoginPage };
