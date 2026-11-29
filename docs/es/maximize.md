---
title: "Maximize"
sidebar_label: "Maximize"
---

## Maximize (Instrucción)

### Formato

**maximize** ( [expresión_booleana](./booleanexpressions.md) )\
**maximize** [expresión_booleana](./booleanexpressions.md)

### Descripción

Maximiza o restaura desde un programa la ventana principal de BASIC-256, la que contiene la ventana de edición, la ventana de texto y la ventana de gráficos.

**maximize 1** hace exactamente lo mismo que el botón de maximizar de la propia ventana, y **maximize 0** lo mismo que el botón de restaurar, que devuelve la ventana al tamaño y la posición que tenía antes de maximizarse.

Las ventanas interiores se reparten el espacio extra igual que cuando maximizas a mano: la ventana de edición se queda como mucho con dos tercios del ancho, y las ventanas de gráficos y de texto se reparten el resto.

Como es el estado normal de la ventana y no un ajuste propio, se recuerda junto con el resto de la geometría de la ventana cuando BASIC-256 se cierra, igual que cuando pulsas esos botones tú mismo. Por eso, un programa que maximiza la ventana la deja maximizada la próxima vez que se inicie BASIC-256. Añade un **maximize 0** al final del programa si no es eso lo que quieres.

A diferencia de [EditVisible](./editvisible.md), [GraphVisible](./graphvisible.md) y [OutputVisible](./outputvisible.md), que muestran y ocultan los paneles de dentro de la ventana principal, **maximize** cambia la propia ventana principal. Pueden combinarse: oculta los paneles que no necesites y luego maximiza lo que queda.

Hay dos casos en los que la instrucción no hace nada:

- Un programa iniciado con la [opción de línea de comandos](./commandline.md) **-f** (**--full**) se amplía hasta llenar la pantalla disponible sin llegar a maximizarse, así que **maximize 0** no encuentra nada que restaurar. **maximize 1** sigue funcionando.
- Un programa iniciado con **-s** (**--silent**) no tiene ninguna ventana en la pantalla, así que ningún valor tiene sobre qué actuar.

### Ejemplo

    print "filling the screen"
    editvisible 0
    maximize 1
    pause 2

    print "and back the way it was found"
    maximize 0
    editvisible 1

### Véase también

[Opciones de la línea de comandos](./commandline.md), [EditVisible](./editvisible.md), [Graphsize](./graphsize.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md), [MainToolbarVisible](./maintoolbarvisible.md), [Ostype](./ostype.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [System](./system.md), [Version](./version.md)

### Nuevo en la versión

2.1.0.0
