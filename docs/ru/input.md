---
title: "Input"
sidebar_label: "Input"
---

## Input (Оператор)

### Формат

**input** [подсказка](./expressions.md), [переменная](./variables.md)\
**input** [переменная](./variables.md)\
**input** [подсказка](./expressions.md), [переменная_массив](./arrays.md) \[ [индекс](./integerexpressions.md) \]\
**input** [переменная_массив](./arrays.md) \[ [индекс](./integerexpressions.md) \]\
**input** [подсказка](./expressions.md), [переменная_массив](./arrays.md) \[ [индекс_строки](./integerexpressions.md), [индекс_столбца](./integerexpressions.md) \]\
**input** [переменная_массив](./arrays.md) \[ [индекс_строки](./integerexpressions.md), [индекс_столбца](./integerexpressions.md) \]\
**input float** [подсказка](./expressions.md), [переменная](./variables.md)\
**input float** [переменная](./variables.md)\
**input float** [подсказка](./expressions.md), [переменная_массив](./arrays.md) \[ [индекс](./integerexpressions.md) \]\
**input float** [переменная_массив](./arrays.md) \[ [индекс](./integerexpressions.md) \]\
**input float** [подсказка](./expressions.md), [переменная_массив](./arrays.md) \[ [индекс_строки](./integerexpressions.md), [индекс_столбца](./integerexpressions.md) \]\
**input float** [переменная_массив](./arrays.md) \[ [индекс_строки](./integerexpressions.md), [индекс_столбца](./integerexpressions.md) \]\
**input integer** [подсказка](./expressions.md), [переменная](./variables.md)\
**input integer** [переменная](./variables.md)\
**input integer** [подсказка](./expressions.md), [переменная_массив](./arrays.md) \[ [индекс](./integerexpressions.md) \]\
**input integer** [переменная_массив](./arrays.md) \[ [индекс](./integerexpressions.md) \]\
**input integer** [подсказка](./expressions.md), [переменная_массив](./arrays.md) \[ [индекс_строки](./integerexpressions.md), [индекс_столбца](./integerexpressions.md) \]\
**input integer** [переменная_массив](./arrays.md) \[ [индекс_строки](./integerexpressions.md), [индекс_столбца](./integerexpressions.md) \]\
**input string** [подсказка](./expressions.md), [переменная](./variables.md)\
**input string** [переменная](./variables.md)\
**input string** [подсказка](./expressions.md), [переменная_массив](./arrays.md) \[ [индекс](./integerexpressions.md) \]\
**input string** [переменная_массив](./arrays.md) \[ [индекс](./integerexpressions.md) \]\
**input string** [подсказка](./expressions.md), [переменная_массив](./arrays.md) \[ [индекс_строки](./integerexpressions.md), [индекс_столбца](./integerexpressions.md) \]\
**input string** [переменная_массив](./arrays.md) \[ [индекс_строки](./integerexpressions.md), [индекс_столбца](./integerexpressions.md) \]\

### Описание

Ждёт, пока пользователь наберёт строку текста в окне текстового вывода. Когда пользователь нажмёт клавишу Enter (Return), введённое сохраняется в [переменной](./variables.md).\
Если используется просто INPUT и пользователь вводит правильное число, оно преобразуется и сохраняется как целое или дробное. Если INPUT не может преобразовать введённое, оно сохраняется как строка.\
Тип преобразования можно задать принудительно с помощью INPUT FLOAT, INPUT INTEGER или INPUT STRING.\
При желании перед вводом пользователю можно показать [подсказку](./expressions.md).\
Можно указывать и ссылки на элементы массивов.

### См. также

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### История

|  |  |
|----|----|
| 1.99.99.14 | Добавлены INPUT FLOAT, INPUT INTEGER, INPUT STRING; INPUT теперь пытается присвоить переменной правильный тип (целое, дробное или строка) по введённому значению. |
