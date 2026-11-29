---
title: "Variables"
sidebar_label: "Variables"
---

## Variables

Puedes imaginar una variable como un lugar de la memoria del ordenador en el que guardar cosas. Cada variable tiene un nombre que debe empezar por una letra y puede tener cualquier número de letras, cifras y signos de dólar. Los nombres distinguen mayúsculas de minúsculas: la variable ’a’ no es la misma que la variable “A”.\
En BASIC-256 no hace falta definir una variable antes de usarla. La variable se crea la primera vez que se le asigna un valor y conserva ese valor hasta que el programa [termina](./end.md) o la variable se borra con [unassign](./unassign.md).

La palabra clave **let** puede ponerse opcionalmente delante de una asignación, así que `let a = 99` hace exactamente lo mismo que `a = 99`. Se acepta por compatibilidad con dialectos de BASIC antiguos y puede usarse al asignar a una variable normal, a un [array](./arrays.md) entero o a un solo elemento de un array.

### Ejemplo

|  |  |
|----|----|
| a = 99 | Asigna el entero 99 a la variable a |
| nom = “Jim” | Asigna la cadena “Jim” a la variable nom |
| print “Say hello to ” + nom | Añade la cadena de nom a la cadena “Say hello to ” y muestra el resultado |
| a = a + 1 | Toma el valor de a, le suma uno y vuelve a guardar el nuevo valor en a |
| let a = 99 | La palabra clave opcional let; idéntico a a = 99 |

### Véase también

- [Operadores de variables](./variableoperators.md)

### Historial

|           |                                          |
|-----------|------------------------------------------|
| 1.99.99.8 | se eliminó el tipado de las variables    |
