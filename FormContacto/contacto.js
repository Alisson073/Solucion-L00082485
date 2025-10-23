//Contacto
// Validar formulario de contacto (Parte A + Parte B)
function validarContacto(boton) {
    // Obtener los valores de los campos
    const email = document.getElementById('email').value.trim();
    const fechaNacimiento = document.getElementById('fechaNacimiento').value.trim();
    const telefono = document.getElementById('telefono').value.trim();

    // Validar que los campos requeridos estén llenos
    if (!email || !fechaNacimiento || !telefono) {
        alert("⚠️ Por favor, complete todos los campos antes de enviar.");
        return false;
    }

    // Expresión regular EXACTA según la guía
    const emailRegex = /^[a-z][\w.-]+@\w[\w.-]+\.[\w-]*[a-z]$/i;

    // Validar correo electrónico
    if (!emailRegex.test(email)) {
        alert("⚠️ Ingrese un correo electrónico válido (ejemplo: usuario@dominio.com).");
        document.getElementById("email").focus();
        return false;
    }

    // Validar teléfono: exactamente 10 dígitos numéricos
    const telefonoRegex = /^[0-9]{10}$/;
    if (!telefonoRegex.test(telefono)) {
        alert("⚠️ El número de teléfono debe tener exactamente 10 dígitos numéricos.");
        document.getElementById("telefono").focus();
        return false;
    }

    // Deshabilitar botón y cambiar mensaje ----
    boton.disabled = true;                // 1. Deshabilitar el botón
    boton.value = "Enviando datos...";    // 2. Cambiar el texto mostrado

    // ---- Simulación de envío ----
    alert("✅ Formulario enviado correctamente.\n\n" +
          "Correo: " + email + "\n" +
          "Fecha de nacimiento: " + fechaNacimiento + "\n" +
          "Teléfono: " + telefono);

    // 3. Enviar el formulario mediante this.form.submit()
    boton.form.submit();

    return true;
}

// Mensaje de consola al cargar la página
document.addEventListener("DOMContentLoaded", function() {
    console.log("Formulario de contacto cargado correctamente.");
});
