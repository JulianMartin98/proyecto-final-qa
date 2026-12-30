# Automation Exercise QA - Equipo 5

Proyecto final del curso de QA Automatizado. Contiene las pruebas del módulo
**Checkout & Orders — Compra y confirmación** de
[Automation Exercise](https://automationexercise.com/).

**User Story:** Como comprador, quiero completar el checkout y recibir una
confirmación para finalizar mi pedido.

## Integrantes

| Integrante | Casos |
| --- | --- |
| Julián Martin | CO-03 y CO-06 |
| Camila Laguna Racedo | CO-01 y CO-02 |
| Franco Nahuel Herrera | CO-04 y CO-05 |

## Tecnologías

- [Playwright Test](https://playwright.dev/)
- JavaScript con CommonJS
- Page Object Model
- API Testing con el fixture `request`
- GitHub Actions
- Reporter HTML

## Requisitos previos

- Node.js 20 o superior
- npm
- Conexión a Internet

## Instalación

```bash
git clone https://github.com/JulianMartin98/proyecto-final-qa.git
cd proyecto-final-qa
git switch dev
npm install
npx playwright install
```

## Ejecutar las pruebas

```bash
npm test                              # todas las pruebas
npm run test:headed                   # con el navegador visible
npx playwright test --ui              # modo interfaz visual
npx playwright test tests/ui          # solo UI
npx playwright test tests/api         # solo API
npx playwright test -g "CO-06"        # un caso
npm run report                        # reporte HTML
```

## Estructura del proyecto

```text
proyecto-final-qa/
├── .github/workflows/
│   └── playwright.yml
├── fixtures/
│   ├── baseTest.js
│   └── usuarioApi.js
├── pages/
│   ├── CartPage.js
│   ├── CheckoutPage.js
│   ├── LoginPage.js
│   ├── PaymentPage.js
│   ├── ProductsPage.js
│   └── SignupPage.js
├── test-data/
│   ├── tarjeta.js
│   └── usuario.js
├── tests/
│   ├── api/
│   └── ui/
├── .gitignore
├── package.json
├── package-lock.json
└── playwright.config.js
```

- `fixtures/baseTest.js`: crea el usuario de prueba, lo borra al terminar y bloquea la publicidad del sitio.
- `fixtures/usuarioApi.js`: requests a la API de usuarios.
- `pages/`: locators y acciones de cada página.
- `test-data/`: datos ficticios.

## Casos de prueba

En todos los casos el usuario es ficticio, con un email distinto en cada
ejecución, y los productos se leen del listado del sitio en el momento.

### CO-01 - Iniciar el checkout (UI)

- **Precondiciones:** usuario registrado y con sesión iniciada.
- **Datos:** usuario ficticio y un producto del listado.
- **Pasos:** iniciar sesión, agregar un producto, abrir el carrito y presionar "Proceed To Checkout".
- **Resultado esperado:** se abre `/checkout` con la dirección del usuario y el botón "Place Order".
- **Evidencia:** captura en el reporte HTML.

### CO-02 - Resumen del pedido (UI)

- **Precondiciones:** usuario con sesión iniciada y dos productos en el carrito.
- **Datos:** usuario ficticio y dos productos del listado, con cantidades 1 y 2.
- **Pasos:** iniciar sesión, agregar los productos e ir al checkout.
- **Resultado esperado:** cada producto figura con su precio, cantidad y total, sin importar el orden. El monto total es la suma.
- **Evidencia:** captura en el reporte HTML.

### CO-03 - Consultar los datos de dirección por email (API)

- **Precondiciones:** usuario registrado.
- **Datos:** email del usuario ficticio.
- **Pasos:** enviar `GET /api/getUserDetailByEmail` con el email.
- **Resultado esperado:** status HTTP 200. En el body, `responseCode` 200 y los datos de dirección del usuario.
- **Evidencia:** body de la respuesta en el reporte HTML.
- **Observación:** con un email inexistente el sitio también responde HTTP 200, y el 404 viene en `responseCode`. Por eso se validan por separado.

### CO-04 - Completar los datos de pago (UI)

- **Precondiciones:** usuario con sesión iniciada y pedido en la página de pago.
- **Datos:** tarjeta ficticia de `test-data/tarjeta.js`.
- **Pasos:** completar nombre, número, CVC, mes y año.
- **Resultado esperado:** cada campo tiene el dato ingresado y el botón de pago está habilitado.
- **Evidencia:** captura en el reporte HTML.

### CO-05 - Finalizar una compra (UI)

- **Precondiciones:** usuario con sesión iniciada y pedido en la página de pago.
- **Datos:** tarjeta ficticia de `test-data/tarjeta.js`.
- **Pasos:** completar los datos y presionar "Pay and Confirm Order".
- **Resultado esperado:** se muestran "Order Placed!" y "Congratulations! Your order has been confirmed!".
- **Evidencia:** captura en el reporte HTML.

### CO-06 - Comprar registrándose durante el checkout (UI / E2E)

- **Precondiciones:** sin sesión iniciada y con un email no registrado.
- **Datos:** usuario ficticio, tarjeta ficticia y un producto del listado.
- **Pasos:** agregar un producto, ir al checkout, registrarse desde el aviso, volver al carrito, confirmar el pedido y pagar.
- **Resultado esperado:** la cuenta se crea, el carrito conserva el producto, el checkout muestra la dirección registrada y la compra se confirma.
- **Evidencia:** captura en el reporte HTML.

## Reportes

- `playwright-report/`: reporte HTML. Incluye una captura de cada prueba de UI y, si falla, video y trace.
- En GitHub Actions, el reporte se descarga desde la ejecución, en **Artifacts**.

`node_modules/`, `test-results/`, `playwright-report/` y `.env` están excluidos de Git.

## Ramas

- `main`: versión final. No se modifica hasta que el profesor apruebe el proyecto.
- `dev`: rama de trabajo del equipo.

Para trabajar en `dev`:

```bash
git switch dev
git pull
```

Para subir los cambios:

```bash
git add .
git commit -m "test: agregar CO-XX"
git pull --rebase
git push
```
