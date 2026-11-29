---
title: "System"
sidebar_label: "System"
---

## System (Instrucción)

### Formato

**system** [expresión](./expressions.md)\
**system** ( [expresión](./expressions.md) )

### Descripción

Ejecuta una orden u otro programa y espera a que termine. AVISO: esta instrucción puede ser muy peligrosa. Úsala solo si sabes lo que haces.

El programa que se nombra primero en la cadena se inicia directamente, con el resto de la cadena como argumentos. No se abre ninguna ventana de terminal ni se usa ningún intérprete de órdenes, y lo que muestre la orden se descarta. Las órdenes que forman parte de un intérprete de órdenes y no son programas propios —**dir**, **copy** y **del** en Windows— necesitan que se nombre el intérprete: system "cmd /c dir > files.txt" escribe la lista de archivos en files.txt, mientras que system "dir" no hace nada sin decir nada.

La instrucción está desactivada salvo que la permita la opción "Permitir la instrucción SYSTEM" de la pestaña Avanzado de las Preferencias. Con **No permitir**, el valor por defecto, detiene el programa con el error "You do not have permission to use this statement/function." Con **Pedir confirmación al usuario**, BASIC256 muestra la orden y pregunta primero; a un programa ejecutado con --silent no se le puede preguntar y recibe un rechazo. **Permitir** ejecuta todas las órdenes sin preguntar.

### Ejemplo

    system "notepad"
    print "Notepad has been closed."

En Windows, abre el Bloc de notas y muestra el mensaje cuando se vuelve a cerrar.

### Véase también

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### Historial

|        |                        |
|--------|------------------------|
| 0.9.5h | Nuevo en esta versión  |
