// Clase CheckoutPage: representa el checkout con las direcciones y el resumen del pedido
class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.direccionEntrega = page.locator('#address_delivery');
    this.direccionFacturacion = page.locator('#address_invoice');
    this.productos = page.locator('.cart_description h4');
    this.montoTotal = page.locator('tr', { hasText: 'Total Amount' }).locator('.cart_total_price');
    this.comentarioInput = page.locator('textarea[name="message"]');
    this.placeOrderBtn = page.getByRole('link', { name: 'Place Order' });
  }

  // Devuelve la fila del resumen que corresponde a un producto
  filaProducto(nombre) {
    return this.page
      .locator('#cart_info tr')
      .filter({ has: this.page.getByRole('heading', { name: nombre, exact: true }) });
  }

  async confirmarPedido(comentario) {
    await this.comentarioInput.fill(comentario);
    await this.placeOrderBtn.click();
  }
}

module.exports = { CheckoutPage };
