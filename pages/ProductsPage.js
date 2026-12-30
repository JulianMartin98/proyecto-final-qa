// Clase ProductsPage: representa el listado y el detalle de productos
class ProductsPage {
  constructor(page) {
    this.page = page;
    this.tarjetas = page.locator('.features_items .product-image-wrapper');
    this.cantidadInput = page.locator('#quantity');
    this.agregarBtn = page.locator('button.cart');
    this.mensajeAgregado = page.getByText('Your product has been added to cart.');
  }

  async goto() {
    await this.page.goto('/products', { waitUntil: 'domcontentloaded' });
  }

  // Lee nombre, precio y link de un producto del listado, para no usar datos fijos en los tests
  async obtenerProducto(posicion) {
    const tarjeta = this.tarjetas.nth(posicion);
    const nombre = await tarjeta.locator('.productinfo p').innerText();
    const precio = await tarjeta.locator('.productinfo h2').innerText();
    const link = await tarjeta.getByRole('link', { name: 'View Product' }).getAttribute('href');

    return { nombre: nombre.trim(), precio: Number(precio.replace('Rs. ', '')), link };
  }

  // Entra al detalle del producto y lo agrega al carrito
  async agregarAlCarrito(producto, cantidad = 1) {
    await this.page.goto(producto.link, { waitUntil: 'domcontentloaded' });
    await this.cantidadInput.fill(String(cantidad));
    await this.agregarBtn.click();
    await this.mensajeAgregado.waitFor();
  }
}

module.exports = { ProductsPage };
