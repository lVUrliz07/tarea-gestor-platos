// Asegurarse de que las funciones estén en el ámbito global
window.showLogin = function() {
    console.log('Mostrando login');
    hideAllModals();
    const modal = document.getElementById('login-modal');
    if (modal) {
        modal.classList.remove('hidden');
        document.getElementById('login-email')?.focus();
    }
};

window.showRegister = function() {
    console.log('Mostrando registro');
    hideAllModals();
    const modal = document.getElementById('register-modal');
    if (modal) {
        modal.classList.remove('hidden');
        document.getElementById('register-name')?.focus();
    }
};

window.showAddPlato = function() {
    hideAllModals();
    const modal = document.getElementById('add-plato-modal');
    if (modal) {
        modal.classList.remove('hidden');
        document.getElementById('plato-nombre')?.focus();
    }
};

window.hideModal = function(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
    }
};

window.hideAllModals = function() {
    document.querySelectorAll('[id$="-modal"]').forEach(modal => {
        modal.classList.add('hidden');
    });
};

// Cerrar modales al hacer clic fuera del contenido
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('bg-black')) {
        hideAllModals();
    }
});

// Cerrar con la tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        hideAllModals();
    }
});
