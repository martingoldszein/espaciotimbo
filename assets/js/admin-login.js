const identity = window.netlifyIdentity;
const identityMessage = document.getElementById('identityMessage');
const identityLoginBtn = document.getElementById('identityLoginBtn');

function tieneAccesoAdmin(user) {
  const roles = user && user.app_metadata && user.app_metadata.roles;
  return Array.isArray(roles) && roles.includes('admin');
}

if (!identity) {
  identityMessage.textContent = 'No se pudo cargar el servicio de autenticación.';
  identityLoginBtn.disabled = true;
  console.error('No se pudo cargar Netlify Identity.');
} else {
  identity.on('init', function(user) {
    if (tieneAccesoAdmin(user)) {
      window.location.replace('/admin.html');
    } else if (user) {
      identityMessage.textContent = 'Esta cuenta no tiene permiso para acceder al panel.';
    }
  });

  identity.on('login', function(user) {
    if (tieneAccesoAdmin(user)) {
      window.location.replace('/admin.html');
      return;
    }

    identityMessage.textContent = 'Esta cuenta no tiene permiso para acceder al panel.';
    identity.logout().catch(function(error) {
      console.error('No se pudo cerrar la sesión sin permisos:', error);
    });
  });

  identity.on('error', function(error) {
    identityMessage.textContent = 'No se pudo iniciar sesión. Intenta nuevamente.';
    console.error('Error de Netlify Identity:', error);
  });

  identityLoginBtn.addEventListener('click', function() {
    identity.open('login');
  });
}
