const { test: base, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { SignupPage } = require('../pages/SignupPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { PaymentPage } = require('../pages/PaymentPage');
const { UsuarioApi } = require('./usuarioApi');
const { generarUsuario } = require('../test-data/usuario');

const test = base.extend({
  // Bloquea la publicidad del sitio porque tapa botones e interrumpe la navegación
  page: async ({ page }, use) => {
    await page.route(/googlesyndication|doubleclick|googleadservices/, (route) => route.abort());
    await use(page);
  },

  usuarioApi: async ({ request }, use) => {
    await use(new UsuarioApi(request));
  },

  // Datos de un usuario que todavía no existe. Al terminar el test se borra la cuenta.
  usuarioNuevo: async ({ usuarioApi }, use) => {
    const usuario = generarUsuario();
    await use(usuario);
    await usuarioApi.borrar(usuario);
  },

  // Usuario ya registrado (se crea por API antes del test)
  usuarioRegistrado: async ({ usuarioApi, usuarioNuevo }, use) => {
    const response = await usuarioApi.crear(usuarioNuevo);
    const body = await response.json();
    expect(body.responseCode).toBe(201);
    await use(usuarioNuevo);
  },

  // Página de login ya abierta
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await use(loginPage);
  },

  // Las demás páginas, listas para usar en los tests
  signupPage: async ({ page }, use) => { await use(new SignupPage(page)); },
  productsPage: async ({ page }, use) => { await use(new ProductsPage(page)); },
  cartPage: async ({ page }, use) => { await use(new CartPage(page)); },
  checkoutPage: async ({ page }, use) => { await use(new CheckoutPage(page)); },
  paymentPage: async ({ page }, use) => { await use(new PaymentPage(page)); },
});

module.exports = { test, expect };
