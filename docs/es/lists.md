---
title: "Listas"
sidebar_label: "Listas"
---

## Listas de array: valores en 1 y 2 dimensiones

Una lista de array es o bien un conjunto de valores de una dimensión separados por comas y encerrados entre llaves { }, o bien una lista de listas de array que contiene datos en dos dimensiones. Puedes usar listas de array en muchas instrucciones que esperan arrays, y sirven para crear arrays sin la instrucción dim.

Las funciones [Explode](./explode.md) y [Explodex](./explodex.md) también devuelven una lista que puede usarse en cualquier lugar donde se admitan listas.

### Ejemplo

    words = {"how","now","brown","cow"}
    for n = 0 to words[?]-1
     print words[n]
    next n

    sound {{200,200},{400,300},{200,200}}

### Escribir una lista en varias líneas

Una lista puede escribirse en tantas líneas como haga falta para que se lea bien. Dentro de las llaves { }, el final de una línea no termina la instrucción, así que las filas de una lista de dos dimensiones pueden ponerse una por línea. Las propias llaves pueden ir en líneas aparte, y las líneas en blanco entre las filas se ignoran.

    level = {{1,1,1,1,1},
             {1,0,0,0,1},
             {1,0,2,0,1},
             {1,1,1,1,1}}

También puede escribirse un [comentario](./rem.md) dentro de las llaves, para anotar las filas a medida que se escriben.

    grid = {              # los seis primeros números enteros
       # la fila de arriba
       {1,2,3},
       # y la fila de abajo
       {4,5,6}
    }

Lo mismo vale para una [lista de map](./maplist.md).

### Historial

|  |  |
|----|----|
| 1.99.99.55 | Se añadieron las listas de dos dimensiones |
| 2.0.0.0 | Se aclaró la diferencia entre una lista de valores (array) y una [lista de map: claves y valores](./maplist.md) |
| 2.1.2 | Las listas pueden escribirse en varias líneas, con comentarios dentro de las llaves |
