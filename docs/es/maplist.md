---
title: "Maplist"
sidebar_label: "Maplist"
---

## Lista de map: claves y valores

Una lista de map es un conjunto de claves de tipo cadena y los valores asociados a ellas. La clave y el valor se separan con **‘-\>’** y los pares clave-valor se separan con comas **‘,’**. Recuerda que los maps se ordenan automáticamente por sus claves, y una lista de map se ordena automáticamente al ejecutarse.

Puedes usar listas de map en muchas instrucciones que esperan maps, y sirven para crear un map sin la instrucción [map](./map.md).

Una lista de map puede escribirse en tantas líneas como haga falta, un par por línea, con un [comentario](./rem.md) dentro de las llaves. Consulta [Listas](./lists.md).

### Ejemplo

    inventory = {"apple"->.27,"bananna"->.18,"orange"->.43, "grapefruit"->1.02}
    print "fruit","price"
    foreach f -> p in inventory
        ? f,p
    next

### Historial

|         |                                       |
|---------|---------------------------------------|
| 2.0.0.0 | Se añadieron las listas de map        |
| 2.1.2 | Las listas de map pueden escribirse en varias líneas, con comentarios dentro de las llaves |
