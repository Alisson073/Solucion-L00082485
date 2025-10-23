console.log("Formulario de producto cargado correctamente.");

//Producto
// Función para guardar cambios
function guardarCambios() {
   const nombreProducto = document.getElementById('nombreProducto').value.trim();
   const descripcion = document.getElementById('descripcion').value.trim();
   const foto = document.getElementById('foto').value;
   const precio = document.getElementById('precio').value;
   const impuestos = document.getElementById('impuestos').value;
   const promocion = document.querySelector('input[name="promocion"]:checked').value;
   
   if (!nombreProducto) {
      alert('⚠️ Por favor, ingrese el nombre del producto.');
      return;
   }

   if (!precio || precio <= 0) {
      alert('⚠️ Ingrese un precio válido mayor a 0.');
      return;
   }
   
   alert('✅ Datos guardados correctamente:\n\n' +
         'Producto: ' + nombreProducto + '\n' +
         'Descripción: ' + descripcion + '\n' +
         'Precio: ' + precio + ' ' + document.getElementById('moneda').value + '\n' +
         'Impuestos: ' + impuestos + '%\n' +
         'Promoción: ' + promocion);
}

// Función para borrar todos los datos introducidos
function borrarDatos() {
   if (confirm('¿Está seguro de que desea borrar todos los datos introducidos?')) {
      document.getElementById('FormProducto').reset();
      document.getElementById('foto').value = ''; // El reset no limpia el input file
      alert('🗑️ Todos los datos han sido borrados.');
   }
}
