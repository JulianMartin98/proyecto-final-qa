const { test, expect } = require('../../fixtures/baseTest');
const { tarjeta } = require('../../test-data/tarjeta');

test('CO-06 - Comprar registrándose durante el checkout', async ({ usuarioNuevo, loginPage, signupPage, productsPage, cartPage, checkoutPage, paymentPage }) => {
  // 1. Agrego un producto sin haber iniciado sesión
  await productsPage.goto();
  const producto = await productsPage.obtenerProducto(0);
  await productsPage.agregarAlCarrito(producto);

  // 2. Al ir al checkout, el sitio me pide registrarme
  await cartPage.goto();
  await cartPage.irAlCheckout();
  await cartPage.registroLink.click();

  // 3. Me registro con un usuario nuevo
  await loginPage.iniciarRegistro(usuarioNuevo.name, usuarioNuevo.email);
  await signupPage.completarFormulario(usuarioNuevo);
  await signupPage.continuar();
  await expect(loginPage.usuarioLogueado).toBeVisible();

  // 4. El producto sigue en el carrito
  await cartPage.goto();
  await expect(cartPage.productos).toHaveText([producto.nombre]);

  // 5. El checkout muestra la dirección con la que me registré
  await cartPage.irAlCheckout();
  await expect(checkoutPage.direccionEntrega).toContainText(usuarioNuevo.address1);

  // 6. Pago y valido la confirmación
  await checkoutPage.confirmarPedido('Pedido de práctica');
  await paymentPage.completarDatos(tarjeta);
  await paymentPage.pagar();
  await expect(paymentPage.mensajeConfirmacion).toBeVisible();
});
