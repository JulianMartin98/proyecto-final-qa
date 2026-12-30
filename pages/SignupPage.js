// Clase SignupPage: representa el formulario de registro de una cuenta nueva
class SignupPage {
  constructor(page) {
    this.page = page;
    this.crearCuentaBtn = page.getByTestId('create-account');
    this.cuentaCreada = page.getByTestId('account-created');
    this.continuarBtn = page.getByTestId('continue-button');
  }

  async completarFormulario(usuario) {
    await this.page.locator('#id_gender1').check();
    await this.page.getByTestId('password').fill(usuario.password);
    await this.page.getByTestId('days').selectOption(usuario.birth_date);
    await this.page.getByTestId('months').selectOption(usuario.birth_month);
    await this.page.getByTestId('years').selectOption(usuario.birth_year);
    await this.page.getByTestId('first_name').fill(usuario.firstname);
    await this.page.getByTestId('last_name').fill(usuario.lastname);
    await this.page.getByTestId('company').fill(usuario.company);
    await this.page.getByTestId('address').fill(usuario.address1);
    await this.page.getByTestId('address2').fill(usuario.address2);
    await this.page.getByTestId('country').selectOption(usuario.country);
    await this.page.getByTestId('state').fill(usuario.state);
    await this.page.getByTestId('city').fill(usuario.city);
    await this.page.getByTestId('zipcode').fill(usuario.zipcode);
    await this.page.getByTestId('mobile_number').fill(usuario.mobile_number);
    await this.crearCuentaBtn.click();
  }

  async continuar() {
    await this.continuarBtn.click();
  }
}

module.exports = { SignupPage };
