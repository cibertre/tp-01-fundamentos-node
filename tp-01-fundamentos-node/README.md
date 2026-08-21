# Trabajo Práctico 01
Datos del Alumno: Trentini, Renato Gabriel
## Descripción
Básicamente se trata de dos (02) mini-programitas a fin de repasar la teoria expuesta por el profesor, sobre temas como JavaScript, Node.js, runtime y V8.
## Cómo ejecutar
Primero que todo, tener instalado VisualStudioCode y el entorno de ejecucion Node.js
Ingresar al enlace compartido del repositorio, donde podemos descargar (se descarga en un archivo comprimido) o bien se clona el mismo en nuestro equipo de manera local.
Una vez descargado o clonado el repositorio y se lo tiene localmente, se abre un editor de códigos, nosotros utilizamos Visual Studio Code, abrimos la carpeta "tp-01-fundamentos-node", desplegamos la consola desde el menú en terminal/nueva terminal.
Ya en Consola podemos ejecutar ambos programitas con las siguientes expresiones: "node index.js", "node index.js FrayMamerto" todo ello para poder ejecutar el programita "index.js"; para el programita "orden-event-loop.js" basta con hacer lo mismo en consola tipear lo siguiente "node orden-event-loop.js"
## Archivo Generado
Bien, como ya se menciono hay 2 programitas
1) orden-event-loop.js que solo muestra en consola 3 leyendas asignadas, una con un retraso en 0, es decir el callback del setTimeout debe esperar que termine de ejecutarse el programita y que el unico hilo disponible este dispuesto nuevamente para ejecutar esa ultima tarea.
2) index.js, al ejecutarlo, nos genera una carpeta llamada salida dentro de la carpeta principal del proyecto, es decir quedaria asi: tp-01-fundamentos-node/salida y dentro de esta última un archivo de texto llamado "ficha-videojuego.txt" en el que esta plasmada lo que se mostro en pantalla de la ficha, es decir el template - literal. 
## Conceptos
¿Que diferencia existe entre JavaScript, V8 y el runtime de Node.js?
JavaScript basicamente es un lenguaje de programacion, es decir, es la manera o indicacion ejecutada en un entorno de ejecucion que hace de interprete para que un hardware lo entienda.
Existen solo 2 entornos capaces de realizar esa tarea:
* El navegador web
* Node.js
V8 casualmente es un entorno de de ejecucion, es el desarrollado por Google para su navegador principal chrome, es decir entonces es del lado del navegador, de la pantalla.
Node.js es un entorno de ejecucion del lado del servidor sin necesidad de un navegador, pues se escribe el codigo en Javascript y es ejecutado en consola directamente dandole acceso a todo el sistema operativo. 
¿Porque el callback de setTimeout(..., 0) se ejecuta después del código principal?
Node.js es un modelo de ejecucion que cumple 1 instruccion a la vez en un único hilo, cuando se llama al setTimeout(..., 0), registra con un temporizador esa operacion para mas adelante (como que la aparta), cuestion que el codigo principal siga su curso hasta que termine y ahi llama al callback, es decir, cuando el hilo quede disponible ejecuta la funcion que fue apartada del codigo.
¿Cual es la diferencia general entre I/O bloqueante y no bloqueante?
En la operacion bloqueante el flujo de trabajo se clava y espera el resultado para entregarlo directamente, en la no bloqueante el flujo sigue su curso y devuelve el resultado despues.

Podemos decir que la diferencia radical esta en ese congelamiento del unico hilo que se utiliza haciendo que la operacion sea muy lenta.

¿Que responsabilidades cumplen node:path y node:fs en index.js?
Son modulos nativos de Node.js
Mientras que node:path es la herramienta que nos permite declarar la ubicacion, es decir, con esto definimos la ruta donde se trabajara 
node:fs opera sobre el disco, es decir, es la herramienta en si para crear uno o varios archivos o bien añadir contenido