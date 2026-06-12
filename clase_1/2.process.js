console.log("El directorio home es:", process.env.HOME); //
console.log("Las rutas del sistema son:", process.env.PATH.split(":")); // Las rutas del sistema
console.log("Muestra detalles de node:", process.argv); // ['node', 'script.js', 'arg1', 'arg2']
console.log('Versión de Node.js:', process.version);
console.log('Plataforma:', process.platform);
console.log('Directorio actual:', process.cwd());
console.log('ID del proceso:', process.pid);