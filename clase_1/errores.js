

// try {
//     // hga la peticion y levante el modal del loading
// } catch (error) {
    
// } finally {
//     // desaparece el modal del loading
// }

// try {
//   // Código que podría causar un error
//   const resultado = algunaOperacionPeligrosa();
//   console.log('Éxito:', resultado);
// } catch (error) {
//   // Este código se ejecuta si hubo un error
//   console.log('Ocurrió un error:', error.message);
// } finally {
//     console.log('se ejecuta si o si pase lo que pase');
// }

const fs = require('fs');

try {
  const contenido = fs.readFileSync('archivo-inexistente.txt', 'utf-8');
  console.log(contenido);
} catch (error) {
  console.log('No se pudo leer el archivo:', error.message);
}

console.log('El programa continúa ejecutándose');


// // uso del finally

// const fsPromises = require('fs/promises');

// async function procesarArchivo() {
//   try {
//     const datos = await fsPromises.readFile('datos.txt', 'utf-8');
//     console.log('Procesando:', datos);
//     // Hacer algo con los datos
//   } catch (error) {
//     console.log('Error:', error.message);
//   } finally {
//     console.log('Operación completada (con éxito o error)');
//   }
// }

// procesarArchivo();
