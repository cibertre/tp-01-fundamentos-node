const fs = require("fs");
const path = require("node:path");

// Datos del RunTime //

const nombre = process.argv[2] ?? "Renato G. Trentini";
console.log(`Bienvenido, ${nombre}`);
console.log("Versión de Node.Js:", process.version);
console.log("Plataforma:", process.platform);


// Construccion del Objeto //

const videojuego = {
    titulo: "Batman Arkham City",
    desarrollador: "Estudios Rocksteady",
    anio: 2011,
    comunidad: "Juegos de WB y DC",
    motor: "Unreal Engine 3",
    plataformas: ["PC", "Playstation 3", "Nintendo Wii - U", "Xbox One", "Playstation 4", "Nintendo Switch"],
    "¿Es Multijugador?": false 
    };

// Preparacion de Valores //

const plataformasComoTexto = videojuego.plataformas.join(", ");
const multijugador = videojuego["¿Es Multijugador?"] ? "Si" : "No";

// Construccion de la Ficha en un Template literal //

const ficha = `FICHA DE VIDEOJUEGO
=========
Estudiante: ${nombre}
Node.js: ${process.version}
Plataforma del Sistema: ${process.platform}

Titulo: ${videojuego.titulo}
Desarrollador: ${videojuego.desarrollador}
Año: ${videojuego.anio}
Plataformas: ${plataformasComoTexto}
¿Es Multijugador?: ${multijugador}`
;

// Construccion de Rutas // aun no existen se define las variables

const carpetaSalida = path.join(__dirname, "salida");
const rutaArchivo = path.join(carpetaSalida, "ficha-videojuego.txt");

// Creacion de Rutas // aun no existen se define las variables

fs.mkdirSync(carpetaSalida, { recursive: true });
fs.writeFileSync(rutaArchivo, ficha, "utf8");

// Informar el resultado //

console.log(ficha);
console.log(`Archivo generado en: ${rutaArchivo}`);
