const { test, expect } = require('../../fixtures/baseTest');
const { LoginPage } = require('../../pages/LoginPage');
const { SignupPage } = require('../../pages/SignupPage');
const { ProductsPage } = require('../../pages/ProductsPage');
const { CartPage } = require('../../pages/CartPage');
const { CheckoutPage } = require('../../pages/CheckoutPage');
const { PaymentPage } = require('../../pages/PaymentPage');
const { tarjeta } = require('../../test-data/tarjeta');

test('CO-06 - Comprar registrándose durante el checkout', async ({ page, usuarioNuevo }) => {
  const login = new LoginPage(page);
  const signup = new SignupPage(page);
  const products = new ProductsPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);
  const payment = new PaymentPage(page);

  // Agrego un producto sin haber iniciado sesión
  await products.goto();
  const producto = await products.obtenerProducto(0);
  await products.agregarAlCarrito(producto);

  // Al ir al checkout, el sitio pide registrarse
  await cart.goto();
  await cart.irAlCheckout();
  await expect(cart.avisoRegistro).toBeVisible();
  await cart.registroLink.click();

  // Me registro con un usuario nuevo
  await login.iniciarRegistro(usuarioNuevo.name, usuarioNuevo.email);
  await signup.completarFormulario(usuarioNuevo);
  await expect(signup.cuentaCreada).toBeVisible();
  await signup.continuar();
  await expect(login.usuarioLogueado).toContainText(usuarioNuevo.name);

  // El producto sigue en el carrito y ahora puedo ir al checkout
  await cart.goto();
  await expect(cart.productos).toHaveText([producto.nombre]);
  await cart.irAlCheckout();

  // El checkout muestra la dirección con la que me registré y el producto elegido
  await expect(page).toHaveURL(/checkout/);
  await expect(checkout.direccionEntrega).toContainText(usuarioNuevo.address1);
  await expect(checkout.direccionEntrega).toContainText(usuarioNuevo.city);
  await expect(checkout.productos).toHaveText([producto.nombre]);

  // Pago y valido la confirmación
  await checkout.confirmarPedido('Pedido de práctica');
  await payment.completarDatos(tarjeta);
  await payment.pagar();
  await expect(payment.pedidoRealizado).toBeVisible();
  await expect(payment.mensajeConfirmacion).toBeVisible();
});
