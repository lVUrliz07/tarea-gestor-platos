# Menú de Restaurante - Aplicación Web

Aplicación web simple para la gestión del menú de un restaurante, con autenticación de usuarios y operaciones CRUD para los platos.

## 🚀 Características Principales

- **Autenticación de Usuarios**
  - Registro e inicio de sesión
  - Roles de usuario (administrador/cliente)
  - Protección de rutas

- **Gestión de Menú**
  - Visualización de platos por categorías
  - Búsqueda y filtrado
  - Agregar, editar y eliminar platos (solo administradores)

- **Interfaz Intuitiva**
  - Diseño responsivo con Tailwind CSS
  - Notificaciones en tiempo real
  - Carga dinámica de contenido

## 🛠️ Tecnologías Utilizadas

- **Frontend**: HTML5, JavaScript, Tailwind CSS
- **Backend**: Node.js, Express, JSON Server
- **Autenticación**: JWT (JSON Web Tokens)
- **Base de Datos**: JSON (db.json)

## 🚀 Cómo Empezar

### Requisitos Previos

- Node.js (v14 o superior)
- npm o yarn

### Instalación

1. Clona el repositorio:
   ```bash
   git clone [URL_DEL_REPOSITORIO]
   ```

2. Instala las dependencias del servidor:
   ```bash
   cd api
   npm install
   ```

3. Inicia el servidor de desarrollo:
   ```bash
   npm start
   ```
   El servidor estará disponible en: `http://localhost:3000`

4. Abre `simple.html` en tu navegador para acceder a la aplicación.

## 📝 Uso

### Credenciales de Prueba

**Administrador:**
- Email: admin@example.com
- Contraseña: admin123

**Usuario Regular:**
- Email: user@example.com
- Contraseña: user123

### Como Usar

1. **Inicia sesión** con tus credenciales
2. **Explora el menú** de platos disponibles
3. **Filtra** por categoría usando los botones
4. **Administra** el menú (solo administradores)
   - Agrega nuevos platos
   - Edita o elimina platos existentes

## 📂 Estructura del Proyecto

```
├── api/               # Backend y base de datos
│   ├── db.json       # Base de datos JSON
│   ├── server.js     # Configuración del servidor
│   └── package.json  # Dependencias del servidor
├── public/           # Frontend
│   ├── simple.html   # Aplicación principal
│   └── js/           # Scripts de la aplicación
└── README.md         # Este archivo
```

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

---

