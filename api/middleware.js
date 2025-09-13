module.exports = (req, res, next) => {
  // Middleware para manejar la autenticación simulada
  if (req.method === 'POST' && req.path === '/login') {
    if (req.body.email && req.body.password) {
      const users = require('./db.json').users;
      const user = users.find(u => u.email === req.body.email);
      
      if (user) {
        // En un caso real, deberíamos verificar la contraseña con bcrypt
        // Para esta demo, asumimos que la contraseña es correcta
        return res.status(200).json({
          access_token: 'fake-jwt-token',
          user: {
            id: user.id,
            email: user.email,
            role: user.role
          }
        });
      }
    }
    return res.status(401).json({ message: 'Credenciales inválidas' });
  }
  
  // Continuar con la solicitud
  next();
};
