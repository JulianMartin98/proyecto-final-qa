// Genera un usuario ficticio. El email cambia en cada llamada para que no se repita entre tests.
function generarUsuario() {
  const id = `${Date.now()}${Math.floor(Math.random() * 10000)}`;

  return {
    name: `Tester ${id}`,
    email: `qa.equipo5.${id}@example.com`,
    password: 'Practica123!',
    title: 'Mr',
    birth_date: '10',
    birth_month: '5',
    birth_year: '1995',
    firstname: 'Tester',
    lastname: 'Rolling',
    company: 'Empresa Ficticia',
    address1: 'Calle Falsa 123',
    address2: 'Piso 4',
    country: 'Canada',
    state: 'Ontario',
    city: 'Toronto',
    zipcode: '10101',
    mobile_number: '5550001234',
  };
}

module.exports = { generarUsuario };
