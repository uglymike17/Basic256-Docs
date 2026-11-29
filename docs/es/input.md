---
title: "Input"
sidebar_label: "Input"
---

## Input (Instrucción)

### Formato

**input** [mensaje](./expressions.md), [variable](./variables.md)\
**input** [variable](./variables.md)\
**input** [mensaje](./expressions.md), [variable_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input** [variable_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input** [mensaje](./expressions.md), [variable_array](./arrays.md) \[ [índice_fila](./integerexpressions.md), [índice_columna](./integerexpressions.md) \]\
**input** [variable_array](./arrays.md) \[ [índice_fila](./integerexpressions.md), [índice_columna](./integerexpressions.md) \]\
**input float** [mensaje](./expressions.md), [variable](./variables.md)\
**input float** [variable](./variables.md)\
**input float** [mensaje](./expressions.md), [variable_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input float** [variable_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input float** [mensaje](./expressions.md), [variable_array](./arrays.md) \[ [índice_fila](./integerexpressions.md), [índice_columna](./integerexpressions.md) \]\
**input float** [variable_array](./arrays.md) \[ [índice_fila](./integerexpressions.md), [índice_columna](./integerexpressions.md) \]\
**input integer** [mensaje](./expressions.md), [variable](./variables.md)\
**input integer** [variable](./variables.md)\
**input integer** [mensaje](./expressions.md), [variable_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input integer** [variable_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input integer** [mensaje](./expressions.md), [variable_array](./arrays.md) \[ [índice_fila](./integerexpressions.md), [índice_columna](./integerexpressions.md) \]\
**input integer** [variable_array](./arrays.md) \[ [índice_fila](./integerexpressions.md), [índice_columna](./integerexpressions.md) \]\
**input string** [mensaje](./expressions.md), [variable](./variables.md)\
**input string** [variable](./variables.md)\
**input string** [mensaje](./expressions.md), [variable_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input string** [variable_array](./arrays.md) \[ [índice](./integerexpressions.md) \]\
**input string** [mensaje](./expressions.md), [variable_array](./arrays.md) \[ [índice_fila](./integerexpressions.md), [índice_columna](./integerexpressions.md) \]\
**input string** [variable_array](./arrays.md) \[ [índice_fila](./integerexpressions.md), [índice_columna](./integerexpressions.md) \]\

### Descripción

Espera a que el usuario escriba una línea de texto en la ventana de texto. Cuando el usuario pulsa la tecla Intro, lo que ha escrito se guarda en una [variable](./variables.md).\
Con INPUT a secas, si el usuario escribe un número válido, se convierte y se guarda como entero o como número de coma flotante. Si INPUT no puede convertir lo que se ha escrito, se guarda como cadena.\
Puedes forzar el tipo de conversión con INPUT FLOAT, INPUT INTEGER o INPUT STRING.\
Opcionalmente, se puede mostrar al usuario un [mensaje](./expressions.md) para pedirle el dato.\
También pueden indicarse elementos de un array.

### Véase también

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Historial

|  |  |
|----|----|
| 1.99.99.14 | Se añadieron INPUT FLOAT, INPUT INTEGER e INPUT STRING, y INPUT pasó a intentar asignar a la variable el tipo correcto (entero, coma flotante o cadena) según lo que escribe el usuario. |
