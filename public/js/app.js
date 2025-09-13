// Configuración global
const API_URL = 'http://localhost:3001';
let currentUser = null;

// Referencias a elementos del DOM
const platosContainer = document.getElementById('platos-container');
const authButtons = document.getElementById('auth-buttons');
const userMenu = document.getElementById('user-menu');
const usernameSpan = document.getElementById('username');
const statusIndicator = document.getElementById('status-indicator');

// Referencias a botones
document.addEventListener('DOMContentLoaded', () => {
    // Botones de autenticación
    const loginButton = document.getElementById('login-button');
    const registerButton = document.getElementById('register-button');
    const logoutButton = document.getElementById('logout-button');
    const addPlatoButton = document.getElementById('add-plato-button');

    // Formularios
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const addPlatoForm = document.getElementById('add-plato-form');

    // Event Listeners
    if (loginButton) loginButton.addEventListener('click', showLogin);
    if (registerButton) registerButton.addEventListener('click', showRegister);
    if (logoutButton) logoutButton.addEventListener('click', logout);
    if (addPlatoButton) addPlatoButton.addEventListener('click', showAddPlato);
    
    if (loginForm) loginForm.addEventListener('submit', handleLogin);
    if (registerForm) registerForm.addEventListener('submit', handleRegister);
    if (addPlatoForm) addPlatoForm.addEventListener('submit', handleAddPlato);

    // Inicialización
    checkAuth();
    checkApiStatus();
    loadPlatos();
});

// Verificar estado de la API
async function checkApiStatus() {
    try {
        const response = await fetch(`${API_URL}/status`);
        if (response.ok) {
            updateStatus('Conectado a la API', 'bg-green-500');
        } else {
            updateStatus('Error en la API', 'bg-red-500');
        }
    } catch (error) {
        updateStatus('No se pudo conectar a la API', 'bg-red-500');
    }
}

function updateStatus(message, statusClass) {
    if (statusIndicator) {
        const indicator = statusIndicator;
        indicator.className = `w-3 h-3 rounded-full mr-2 ${statusClass}`;
        document.getElementById('api-status').textContent = message;
    }
}

// Verificar autenticación
function checkAuth() {
    const token = localStorage.getItem('token');
    if (token) {
        currentUser = JSON.parse(localStorage.getItem('user') || '{}');
        if (authButtons) authButtons.classList.add('hidden');
        if (userMenu) userMenu.classList.remove('hidden');
        if (usernameSpan) usernameSpan.textContent = currentUser?.name || 'Usuario';
    } else {
        if (authButtons) authButtons.classList.remove('hidden');
        if (userMenu) userMenu.classList.add('hidden');
    }
}

// Mostrar notificación
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `fixed top-4 right-4 px-6 py-3 rounded-md shadow-lg text-white font-medium ${
        type === 'error' ? 'bg-red-500' : 
        type === 'success' ? 'bg-green-500' : 
        'bg-blue-500'
    }`;
    notification.textContent = message;
    notification.style.zIndex = '1000';
    notification.style.animation = 'slideIn 0.3s forwards';
    
    document.body.appendChild(notification);
    
    // Eliminar la notificación después de 5 segundos
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s forwards';
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Iniciar sesión
async function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password })
        });

        const data = await response.json();
        
        if (response.ok) {
            localStorage.setItem('token', data.access_token);
            localStorage.setItem('user', JSON.stringify(data.user));
            currentUser = data.user;
            
            // Limpiar el formulario
            event.target.reset();
            
            checkAuth();
            hideModal('login-modal');
            showNotification('Inicio de sesión exitoso', 'success');
            loadPlatos();
        } else {
            throw new Error(data.message || 'Error en el inicio de sesión');
        }
    } catch (error) {
        console.error('Error:', error);
        showNotification(error.message || 'Error al iniciar sesión', 'error');
    }
}

// Cerrar sesión
function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    currentUser = null;
    checkAuth();
    showNotification('Sesión cerrada correctamente', 'success');
    loadPlatos();
    hideAllModals();
}

// Cargar platos
async function loadPlatos() {
    try {
        const response = await fetch(`${API_URL}/platos`);
        
        if (!response.ok) {
            throw new Error('Error al cargar los platos');
        }
        
        const platos = await response.json();
        
        // Obtener categorías para mostrar los nombres
        const categoriasResponse = await fetch(`${API_URL}/categories`);
        if (!categoriasResponse.ok) {
            throw new Error('Error al cargar las categorías');
        }
        
        const categorias = await categoriasResponse.json();
        
        const categoriasMap = {};
        categorias.forEach(cat => {
            categoriasMap[cat.id] = cat.name;
        });
        
        if (platosContainer) {
            if (platos.length === 0) {
                platosContainer.innerHTML = `
                    <div class="col-span-3 text-center py-8">
                        <p class="text-gray-500">No hay platos disponibles en el menú.</p>
                    </div>
                `;
                return;
            }
            
            platosContainer.innerHTML = platos.map(plato => `
                <div class="bg-white rounded-lg shadow-md overflow-hidden">
                    <div class="p-6">
                        <h3 class="text-xl font-semibold text-gray-800 mb-2">${plato.name || 'Plato sin nombre'}</h3>
                        <p class="text-gray-600 mb-4">${plato.description || 'Sin descripción'}</p>
                        <div class="flex justify-between items-center">
                            <span class="text-lg font-bold text-gray-800">S/${plato.price ? plato.price.toFixed(2) : '0.00'}</span>
                            <span class="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                                ${categoriasMap[plato.categoryId] || 'Sin categoría'}
                            </span>
                        </div>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error al cargar los platos:', error);
        showNotification(error.message || 'Error al cargar el menú', 'error');
        
        if (platosContainer) {
            platosContainer.innerHTML = `
                <div class="col-span-3 text-center py-8">
                    <p class="text-red-500">Error al cargar el menú. Por favor, intente de nuevo más tarde.</p>
                </div>
            `;
        }
    }
}

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    checkAuth();
    checkApiStatus();
    loadPlatos();
    
    // Configurar manejadores de eventos
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
    
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
    
    const addPlatoForm = document.getElementById('add-plato-form');
    if (addPlatoForm) {
        addPlatoForm.addEventListener('submit', handleAddPlato);
    }
    
    // Cerrar modales al hacer clic en el fondo
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.add('hidden');
            }
        });
    });
});
