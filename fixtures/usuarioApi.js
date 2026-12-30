// Clase UsuarioApi: agrupa los endpoints de usuario de https://automationexercise.com/api_list
class UsuarioApi {
  constructor(request) {
    this.request = request;
  }

  // API 11: crear cuenta
  async crear(usuario) {
    return await this.request.post('/api/createAccount', { form: usuario });
  }

  // API 12: borrar cuenta
  async borrar(usuario) {
    return await this.request.delete('/api/deleteAccount', {
      form: { email: usuario.email, password: usuario.password },
    });
  }

  // API 14: consultar el detalle de un usuario por email
  async obtenerPorEmail(email) {
    return await this.request.get('/api/getUserDetailByEmail', {
      params: { email },
    });
  }
}

module.exports = { UsuarioApi };
