// Clase CartPage: representa el carrito de compras
class CartPage {
  constructor(page) {
    this.page = page;
    this.productos = page.locator('.cart_description h4');
    this.checkoutBtn = page.getByText('Proceed To Checkout');
    this.avisoRegistro = page.getByText('Register / Login account to proceed on checkout.');
    this.registroLink = page.getByRole('link', { name: 'Register / Login' });
  }

  async goto() {
    await this.page.goto('/view_cart', { waitUntil: 'domcontentloaded' });
  }

  async irAlCheckout() {
    await this.checkoutBtn.click();
  }
}

module.exports = { CartPage };
