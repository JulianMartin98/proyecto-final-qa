const { test, expect } = require('../../fixtures/baseTest');

test('CO-03 - Consultar los datos de dirección de un usuario por email', async ({ usuarioApi, usuarioRegistrado }) => {
  const response = await usuarioApi.obtenerPorEmail(usuarioRegistrado.email);

  // Valido el status HTTP real
  expect(response.status()).toBe(200);

  // Valido el body por separado: el sitio responde HTTP 200 aunque el email no exista,
  // el resultado de la consulta viene en responseCode
  const body = await response.json();
  console.log(body);
  expect(body.responseCode).toBe(200);
  expect(body.user.email).toBe(usuarioRegistrado.email);

  // Valido los datos de dirección que usa el checkout
  expect(body.user).toMatchObject({
    first_name: usuarioRegistrado.firstname,
    last_name: usuarioRegistrado.lastname,
    company: usuarioRegistrado.company,
    address1: usuarioRegistrado.address1,
    address2: usuarioRegistrado.address2,
    country: usuarioRegistrado.country,
    state: usuarioRegistrado.state,
    city: usuarioRegistrado.city,
    zipcode: usuarioRegistrado.zipcode,
  });
});
