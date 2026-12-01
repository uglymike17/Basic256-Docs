---
title: "Input"
sidebar_label: "Input"
---

## Input (Istruzione)

### Formato

**input** [messaggio](./expressions.md), [variabile](./variables.md)\
**input** [variabile](./variables.md)\
**input** [messaggio](./expressions.md), [variabile_array](./arrays.md) \[ [indice](./integerexpressions.md) \]\
**input** [variabile_array](./arrays.md) \[ [indice](./integerexpressions.md) \]\
**input** [messaggio](./expressions.md), [variabile_array](./arrays.md) \[ [indice_riga](./integerexpressions.md), [indice_colonna](./integerexpressions.md) \]\
**input** [variabile_array](./arrays.md) \[ [indice_riga](./integerexpressions.md), [indice_colonna](./integerexpressions.md) \]\
**input float** [messaggio](./expressions.md), [variabile](./variables.md)\
**input float** [variabile](./variables.md)\
**input float** [messaggio](./expressions.md), [variabile_array](./arrays.md) \[ [indice](./integerexpressions.md) \]\
**input float** [variabile_array](./arrays.md) \[ [indice](./integerexpressions.md) \]\
**input float** [messaggio](./expressions.md), [variabile_array](./arrays.md) \[ [indice_riga](./integerexpressions.md), [indice_colonna](./integerexpressions.md) \]\
**input float** [variabile_array](./arrays.md) \[ [indice_riga](./integerexpressions.md), [indice_colonna](./integerexpressions.md) \]\
**input integer** [messaggio](./expressions.md), [variabile](./variables.md)\
**input integer** [variabile](./variables.md)\
**input integer** [messaggio](./expressions.md), [variabile_array](./arrays.md) \[ [indice](./integerexpressions.md) \]\
**input integer** [variabile_array](./arrays.md) \[ [indice](./integerexpressions.md) \]\
**input integer** [messaggio](./expressions.md), [variabile_array](./arrays.md) \[ [indice_riga](./integerexpressions.md), [indice_colonna](./integerexpressions.md) \]\
**input integer** [variabile_array](./arrays.md) \[ [indice_riga](./integerexpressions.md), [indice_colonna](./integerexpressions.md) \]\
**input string** [messaggio](./expressions.md), [variabile](./variables.md)\
**input string** [variabile](./variables.md)\
**input string** [messaggio](./expressions.md), [variabile_array](./arrays.md) \[ [indice](./integerexpressions.md) \]\
**input string** [variabile_array](./arrays.md) \[ [indice](./integerexpressions.md) \]\
**input string** [messaggio](./expressions.md), [variabile_array](./arrays.md) \[ [indice_riga](./integerexpressions.md), [indice_colonna](./integerexpressions.md) \]\
**input string** [variabile_array](./arrays.md) \[ [indice_riga](./integerexpressions.md), [indice_colonna](./integerexpressions.md) \]\

### Descrizione

Aspetta che l'utente scriva una riga di testo nella finestra di testo. Quando l'utente preme il tasto Invio, ciò che ha scritto viene memorizzato in una [variabile](./variables.md).\
Con INPUT semplice, se l'utente scrive un numero valido questo viene convertito e memorizzato come intero o come decimale. Se INPUT non riesce a convertire ciò che è stato scritto, lo memorizza come stringa.\
Puoi forzare la conversione di tipo con INPUT FLOAT, INPUT INTEGER o INPUT STRING.\
Facoltativamente all'utente può essere mostrato un [messaggio](./expressions.md) che chiede il valore.\
Si possono indicare anche elementi di array.

### Vedi anche

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Cronologia

|  |  |
|----|----|
| 1.99.99.14 | Aggiunti INPUT FLOAT, INPUT INTEGER e INPUT STRING; INPUT cerca ora di dare alla variabile il tipo giusto (intero, decimale o stringa) in base a ciò che scrive l’utente. |
