---
title: "ArrayAdd"
sidebar_label: "ArrayAdd"
---

## ArrayAdd (Istruzione)

### Formato

**arrayadd** [variabile](./variables.md) , [espressione](./expressions.md)\
**arrayadd** [variabile](./variables.md) , [espressione](./expressions.md) , [espressione](./expressions.md) ...\
**arrayadd** [variabile](./variables.md) , [array](./arrays.md)

L'array può anche essere scritto come [variabile](./variables.md)\[\].

### Descrizione

Aggiunge valori in fondo a un array, rendendolo più grande. Tutto ciò che è già nell'array resta dov'era.

- **Due o più valori** vengono aggiunti come una nuova riga in fondo a un array bidimensionale. Devono esserci tanti valori quante sono le colonne dell'array.
- **Un valore** aggiunto a un array unidimensionale lo allunga di un elemento, così una lista può crescere un elemento alla volta.
- **Un array** può essere dato al posto dei valori. Un array unidimensionale viene usato come una riga di valori, quindi `arrayadd points, {x, y}` fa lo stesso di `arrayadd points, x, y`. Di un array bidimensionale vengono aggiunte tutte le righe, una dopo l'altra.

Se la variabile è ancora vuota, ArrayAdd la trasforma in un array con la forma di ciò che viene aggiunto. Così una tabella o una lista può essere costruita in un ciclo senza un [Dim](./dim.md) prima.

Un array unidimensionale è memorizzato come un array bidimensionale con una riga. Perciò aggiungergli due o più valori aggiunge una seconda riga, che deve essere lunga esattamente quanto la lista: `arrayadd a, 3, 4` trasforma `{1, 2}` in un array di 2 per 2. Per allungare una lista di più elementi, aggiungili uno alla volta.

#### Errori

Una riga con un numero di valori diverso dal numero di colonne dell'array provoca l'errore 14 (ERROR_ARRAYNITEMS), e l'array resta com'era. Aggiungere a una [Map](./map.md), o a una variabile che contiene un singolo valore invece di un array, provoca l'errore 84 (ERROR_EXPECTEDARRAY). Entrambi possono essere intercettati con [Try](./try.md) o [OnError](./onerror.md).

### Esempio

    # una tabella di punti, costruita una riga alla volta
    arrayadd points, 10, 20
    arrayadd points, 30, 40
    arrayadd points, {50, 60}
    for row = 0 to points[?,] - 1
       print points[row,0] + ", " + points[row,1]
    next row

    # una lista, un elemento alla volta
    names = {"Ann", "Bob"}
    arrayadd names, "Cy"
    print implode(names, ", ")

    try
       arrayadd points, 70, 80, 90
    catch
       print "error " + lasterror
    end try

visualizzerà

    10, 20
    30, 40
    50, 60
    Ann, Bob, Cy
    error 14

### Vedi anche

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Dim](./dim.md), [Fill](./fill.md), [Implode](./implode.md), [Map](./map.md), [Redim](./redim.md), [Sort](./sort.md), [Unassign](./unassign.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.3.1 | Nuovo in questa versione |
