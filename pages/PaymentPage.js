// Clase PaymentPage: representa el formulario de pago y la confirmación de la compra
class PaymentPage {
  constructor(page) {
    this.page = page;
    this.nombreInput = page.getByTestId('name-on-card');
    this.numeroInput = page.getByTestId('card-number');
    this.cvcInput = page.getByTestId('cvc');
    this.mesInput = page.getByTestId('expiry-month');
    this.anioInput = page.getByTestId('expiry-year');
    this.pagarBtn = page.getByTestId('pay-button');
    this.pedidoRealizado = page.getByTestId('order-placed');
    this.mensajeConfirmacion = page.getByText('Congratulations! Your order has been confirmed!');
  }

  async completarDatos(tarjeta) {
    await this.nombreInput.fill(tarjeta.nombre);
    await this.numeroInput.fill(tarjeta.numero);
    await this.cvcInput.fill(tarjeta.cvc);
    await this.mesInput.fill(tarjeta.mes);
    await this.anioInput.fill(tarjeta.anio);
  }

  async pagar() {
    await this.pagarBtn.click();
  }
}

module.exports = { PaymentPage };
