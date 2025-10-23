// Función para cambiar entre pestañas
function mostrarTab(tabId) {
    // Ocultar todos los formularios
    document.getElementById('iniciar-sesion').style.display = 'none';
    document.getElementById('registrarse').style.display = 'none';
    
    // Mostrar el formulario seleccionado
    document.getElementById(tabId).style.display = 'block';
    
    // Actualizar las clases activas de las pestañas
    const pestanas = document.querySelectorAll('.pestanas-login li');
    pestanas.forEach(pestana => pestana.classList.remove('pestana-activa'));
    
    if (tabId === 'iniciar-sesion') {
        pestanas[0].classList.add('pestana-activa');
    } else {
        pestanas[1].classList.add('pestana-activa');
    }
}

// Validar formulario de Login
function validarLogin(event) {
    event.preventDefault();
    
    const usuario = document.getElementById('usuario').value.trim();
    const clave = document.getElementById('clave').value.trim();
    
    // Validar que todos los campos estén llenos
    if (!usuario || !clave) {
        alert('TODOS LOS CAMPOS SON OBLIGATORIOS');
        return false;
    }
    
    // Si la validación es exitosa
    alert('Inicio de sesión exitoso\n\nUsuario: ' + usuario);
    
    // Aquí podrías redirigir a la página principal
    // window.location.href = 'index.html';
    
    return false;
}

// Validar formulario de Registro (FormLoginAvanzado)
function validarRegistro(event) {
    event.preventDefault();
    
    // Obtener todos los valores de los campos
    const nom = document.getElementById('nom').value.trim();
    const ape = document.getElementById('ape').value.trim();
    const usu = document.getElementById('usu').value.trim();
    const email = document.getElementById('email').value.trim();
    const pas = document.getElementById('pas').value.trim();
    const telefono = document.getElementById('telefono').value.trim();
    const empresa = document.getElementById('empresa').value.trim();
    const fecha = document.getElementById('fecha').value;
    
    // Validar que TODOS los campos estén llenos
    if (!nom || !ape || !usu || !email || !pas || !telefono || !empresa || !fecha) {
        alert('TODOS LOS CAMPOS SON OBLIGATORIOS');
        return false;
    }
    
    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('Por favor, ingrese un email válido');
        return false;
    }
    
    // Validar que la contraseña tenga al menos 6 caracteres
    if (pas.length < 6) {
        alert('La contraseña debe tener al menos 6 caracteres');
        return false;
    }
    
    // Validar que el teléfono solo contenga números
    const telefonoRegex = /^[0-9]+$/;
    if (!telefonoRegex.test(telefono)) {
        alert('El teléfono debe contener solo números');
        return false;
    }
    
    // Si todas las validaciones son exitosas
    alert('Registro exitoso\n\n' +
          'Nombre: ' + nom + ' ' + ape + '\n' +
          'Usuario: ' + usu + '\n' +
          'Email: ' + email + '\n' +
          'Teléfono: ' + telefono + '\n' +
          'Empresa: ' + empresa + '\n' +
          'Fecha: ' + fecha);
    
    // Limpiar el formulario después del registro exitoso
    document.getElementById('FormLoginAvanzado').reset();
    
    // Opcional: cambiar a la pestaña de inicio de sesión
    // mostrarTab('iniciar-sesion');
    
    return false;
}

// Inicialización cuando carga la página
document.addEventListener('DOMContentLoaded', function() {
    console.log('Formulario de login cargado correctamente');
    
    // Asegurarse de que el formulario de Iniciar Sesión esté visible por defecto
    mostrarTab('iniciar-sesion');
});