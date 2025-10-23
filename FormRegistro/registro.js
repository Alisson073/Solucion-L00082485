//Registro
// Función para activar/desactivar el botón "ENVIAR DATOS"
function toggleEnviarDatos() {
   const propietario = document.getElementById('propietario');
   const btnEnviar = document.getElementById('btnEnviar');

   if (propietario.checked) {
      btnEnviar.disabled = false;
   } else {
      btnEnviar.disabled = true;
   }
}

// Función para mostrar/ocultar el formulario de INFORMACIÓN CONFIDENCIAL
function toggleFormularioConfidencial() {
   const tercero = document.getElementById('tercero');
   const formConfidencial = document.getElementById('formConfidencial');

   if (tercero.checked) {
      formConfidencial.style.display = 'block';
   } else {
      formConfidencial.style.display = 'none';
   }
}

// --- NUEVA FUNCIÓN ---
// Permite que solo uno de los dos checkboxes pueda estar seleccionado
function seleccionarUnico(id) {
   const propietario = document.getElementById('propietario');
   const tercero = document.getElementById('tercero');

   if (id === 'propietario' && propietario.checked) {
      tercero.checked = false;
      toggleFormularioConfidencial();
      toggleEnviarDatos();
   } else if (id === 'tercero' && tercero.checked) {
      propietario.checked = false;
      toggleEnviarDatos();
      toggleFormularioConfidencial();
   } else {
      toggleEnviarDatos();
      toggleFormularioConfidencial();
   }
}

// Función para enviar los datos
function enviarDatos() {
   const calle = document.getElementById('calle').value;
   const transversal = document.getElementById('transversal').value;
   const cantones = document.getElementById('cantones').value;

   if (!calle || !transversal) {
      alert('Por favor, complete todos los campos obligatorios.');
      return;
   }

   alert('Datos enviados correctamente:\n\nCalle: ' + calle + '\nTransversal: ' + transversal + '\nCantón: ' + cantones);
}

// Función para guardar información confidencial
function guardarConfidencial() {
   const codigoPostal = document.getElementById('codigoPostal').value;
   const referencia = document.getElementById('referencia').value;

   if (!codigoPostal || !referencia) {
      alert('Por favor, complete todos los campos de información confidencial.');
      return;
   }

   alert('Información confidencial guardada correctamente.');
}
