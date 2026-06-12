// console.log(global);

const fs = require("fs");

console.log('quien es fs', fs);


// Leer un archivo
const contenido = fs.readFileSync("leer.txt", "utf-8");

console.log("que nos trae el contenido", contenido);


// Escribir un archivo
fs.writeFileSync("nuevo.txt", "este es el nuevo contenido");

// Crear directorios
fs.mkdirSync("crear_directorio");

// Listar archivos
const archivos = fs.readdirSync(".");
console.log(archivos);

fs.stat('leer.txt', function (error, stats) {
  if (error) {
    console.log('Error:', error.message);
    return;
  }
  
  console.log('Es un archivo:', stats.isFile());
  console.log('Es un directorio:', stats.isDirectory());
  console.log('Tamaño en bytes:', stats.size);
  console.log('Última modificación:', stats.mtime);
});