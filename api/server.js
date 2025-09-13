const jsonServer = require('json-server');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();
const cors = require('cors');

// Configuración del servidor
const PORT = 3001;

// Middlewares
server.use(cors());
server.use(jsonServer.bodyParser);
server.use(middlewares);

// Middleware de autenticación simulada
server.post('/login', (req, res) => {
  const { email, password } = req.body;
  
  // Validar que se envíen ambos campos
  if (!email || !password) {
    return res.status(400).jsonp({
      message: 'Por favor ingresa tu correo y contraseña'
    });
  }
  
  const users = router.db.get('users').value();
  const user = users.find(u => u.email === email);
  
  // Verificar si el usuario existe y la contraseña coincide
  if (user && user.password === password) {
    res.jsonp({
      access_token: 'fake-jwt-token',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role || 'user'
      }
    });
  } else {
    res.status(401).jsonp({
      message: 'Correo o contraseña incorrectos'
    });
  }
});

// Endpoint de registro
server.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  const users = router.db.get('users').value();
  
  // Validar que el email no esté en uso
  if (users.some(u => u.email === email)) {
    return res.status(400).jsonp({
      message: 'El correo electrónico ya está en uso'
    });
  }
  
  // Crear nuevo usuario
  const newUser = {
    id: Date.now().toString(),
    name,
    email,
    password, // En una aplicación real, esto debería estar hasheado
    role: 'user',
    createdAt: new Date().toISOString()
  };
  
  // Guardar el usuario
  router.db.get('users').push(newUser).write();
  
  // Responder con éxito
  res.status(201).jsonp({
    message: 'Usuario registrado exitosamente',
    user: {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role
    }
  });
});

// Rutas personalizadas
server.use(jsonServer.rewriter({
  '/api/*': '/$1',
  '/auth/login': '/login'
}));

// Ruta de verificación de estado
server.get('/status', (req, res) => {
  res.jsonp({ status: 'ok', timestamp: new Date().toISOString() });
});

// Usar el enrutador
server.use(router);

// Iniciar el servidor
server.listen(PORT, () => {
  console.log(`JSON Server is running on port ${PORT}`);
});
