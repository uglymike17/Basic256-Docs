---
title: "Input"
sidebar_label: "Input"
---

## Input (Anweisung)

### Format

**input** [Eingabeaufforderung](./expressions.md), [Variable](./variables.md)\
**input** [Variable](./variables.md)\
**input** [Eingabeaufforderung](./expressions.md), [Array_Variable](./arrays.md) \[ [Index](./integerexpressions.md) \]\
**input** [Array_Variable](./arrays.md) \[ [Index](./integerexpressions.md) \]\
**input** [Eingabeaufforderung](./expressions.md), [Array_Variable](./arrays.md) \[ [Zeilenindex](./integerexpressions.md), [Spaltenindex](./integerexpressions.md) \]\
**input** [Array_Variable](./arrays.md) \[ [Zeilenindex](./integerexpressions.md), [Spaltenindex](./integerexpressions.md) \]\
**input float** [Eingabeaufforderung](./expressions.md), [Variable](./variables.md)\
**input float** [Variable](./variables.md)\
**input float** [Eingabeaufforderung](./expressions.md), [Array_Variable](./arrays.md) \[ [Index](./integerexpressions.md) \]\
**input float** [Array_Variable](./arrays.md) \[ [Index](./integerexpressions.md) \]\
**input float** [Eingabeaufforderung](./expressions.md), [Array_Variable](./arrays.md) \[ [Zeilenindex](./integerexpressions.md), [Spaltenindex](./integerexpressions.md) \]\
**input float** [Array_Variable](./arrays.md) \[ [Zeilenindex](./integerexpressions.md), [Spaltenindex](./integerexpressions.md) \]\
**input integer** [Eingabeaufforderung](./expressions.md), [Variable](./variables.md)\
**input integer** [Variable](./variables.md)\
**input integer** [Eingabeaufforderung](./expressions.md), [Array_Variable](./arrays.md) \[ [Index](./integerexpressions.md) \]\
**input integer** [Array_Variable](./arrays.md) \[ [Index](./integerexpressions.md) \]\
**input integer** [Eingabeaufforderung](./expressions.md), [Array_Variable](./arrays.md) \[ [Zeilenindex](./integerexpressions.md), [Spaltenindex](./integerexpressions.md) \]\
**input integer** [Array_Variable](./arrays.md) \[ [Zeilenindex](./integerexpressions.md), [Spaltenindex](./integerexpressions.md) \]\
**input string** [Eingabeaufforderung](./expressions.md), [Variable](./variables.md)\
**input string** [Variable](./variables.md)\
**input string** [Eingabeaufforderung](./expressions.md), [Array_Variable](./arrays.md) \[ [Index](./integerexpressions.md) \]\
**input string** [Array_Variable](./arrays.md) \[ [Index](./integerexpressions.md) \]\
**input string** [Eingabeaufforderung](./expressions.md), [Array_Variable](./arrays.md) \[ [Zeilenindex](./integerexpressions.md), [Spaltenindex](./integerexpressions.md) \]\
**input string** [Array_Variable](./arrays.md) \[ [Zeilenindex](./integerexpressions.md), [Spaltenindex](./integerexpressions.md) \]\

### Beschreibung

Wartet, bis der Benutzer eine Textzeile in das Textfenster eingibt. Drückt der Benutzer die Eingabetaste, wird seine Eingabe in einer [Variable](./variables.md) gespeichert.\
Mit einfachem INPUT wird eine gültige Zahl, die der Benutzer eintippt, umgewandelt und als ganze Zahl oder Gleitkommazahl gespeichert. Kann INPUT die Eingabe nicht umwandeln, wird sie als Zeichenkette gespeichert.\
Mit INPUT FLOAT, INPUT INTEGER oder INPUT STRING kannst du die Typumwandlung erzwingen.\
Optional kann der Benutzer mit einer [Eingabeaufforderung](./expressions.md) zur Eingabe aufgefordert werden.\
Auch Array-Elemente können angegeben werden.

### Siehe auch

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Versionsgeschichte

|  |  |
|----|----|
| 1.99.99.14 | INPUT FLOAT, INPUT INTEGER und INPUT STRING hinzugefügt; INPUT versucht nun, der Variable anhand der Eingabe den richtigen Typ (ganze Zahl, Gleitkommazahl oder Zeichenkette) zu geben. |
