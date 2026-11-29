---
title: "Opciones de la línea de comandos"
sidebar_label: "Opciones de la línea de comandos"
---

## Opciones de la línea de comandos

### Descripción

Cuando ejecutas BASIC256 desde la línea de comandos (shell o cmd) puedes indicar opciones que cambian la interfaz de usuario y su comportamiento. Las opciones aparecen en la tabla de abajo. Cada opción tiene una forma corta y una o varias formas largas; todas hacen exactamente lo mismo.

|  |  |
|----|----|
| Opción | Descripción/uso |
| -h, --help | Muestra la lista de opciones y termina. En Windows, -? hace lo mismo. |
| --help-all | Como --help, pero también muestra las opciones que entiende el propio Qt. |
| -v, --version | Muestra la versión de BASIC256 y termina. |
| -l, --lang, --language *idioma* | Establece el idioma o la configuración regional. Hay traducciones para “de”, “en”, “es”, “fr”, “it”, “nl”, “pt” y “ru”. Una configuración regional que nombra una región, como “nl_BE”, recurre a la parte del idioma. Sin esta opción se usa la configuración regional del sistema. |
| -r, --run | Carga y ejecuta el programa mostrando el código y permitiendo al usuario volver a ejecutarlo. |
| -a, --app, --application | Carga y ejecuta el programa en modo aplicación, y cierra BASIC-256 cuando el programa termina. |
| -g, --graph | Carga y ejecuta el programa mostrando solo la ventana de gráficos. |
| -t, --text | Carga y ejecuta el programa mostrando solo la ventana de texto. |
| -f, --full | Con -r, -a, -g o -t: amplía la ventana a toda la pantalla disponible. Sola, se ignora. |
| -s, --silent | Ejecuta el programa sin ninguna interfaz gráfica. La salida de PRINT va a la salida estándar, los errores van a la salida de errores estándar, y el código de salida del proceso indica si el programa terminó bien. Necesita un nombre de archivo y no puede combinarse con -r, -a, -g ni -t. |

En la línea de comandos también puede indicarse el nombre de un programa BASIC256, pero debe terminar con la extensión <u>*.kbs*</u>. Este archivo se carga en la ventana de edición y se ejecuta automáticamente si además se indica la opción -r.

Las opciones -a, -g y -t son las que hay que usar para ejecutar un programa como una aplicación, sin mostrar el código. Ten en cuenta que las instrucciones [GraphVisible](./graphvisible.md), [EditVisible](./editvisible.md) y [OutputVisible](./outputvisible.md) dentro de un programa se ejecutan mientras este funciona, así que un programa puede volver a mostrar una ventana que la opción había ocultado.

Sin un nombre de archivo que ejecutar, -r, -a, -g y -t se ignoran y se abre el IDE normal. -s es más estricta: informa del problema en la salida de errores estándar y termina con código de salida 1, que es también lo que ocurre cuando no se puede cargar el archivo o el programa termina con un error. Un programa que llega hasta el final termina con código 0.

En Windows, BASIC256 es un programa con ventanas, no un programa de consola. Escribe la salida de --help y --version, y los mensajes y la salida de PRINT de -s, en la consola desde la que se inició; si se inicia desde el Explorador o desde un acceso directo no hay tal consola y ese texto no tiene adónde ir.

### Ejemplo

    basic256 -r hello.kbs

    basic256 -g -f Mandelbrot-256.kbs

    basic256 -s makeindex.kbs > index.txt

ejecuta un programa en el IDE, luego llena la pantalla solo con los gráficos de un
programa y, por último, ejecuta un programa sin ninguna ventana y guarda en un archivo
lo que muestra.

### Véase también

[EditVisible](./editvisible.md), [GraphVisible](./graphvisible.md), [OutputVisible](./outputvisible.md)

### Historial

|            |                          |
|------------|--------------------------|
| 0.9.6.67   | Nuevo en esta versión    |
| 1.99.99.55 | se añadió la opción -a   |
| 2.1        | se añadieron las opciones -g, -t, -f y -s, y se documentaron --help, --version y las formas largas de las opciones antiguas |
