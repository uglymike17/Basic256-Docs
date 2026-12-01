---
title: "Arraybase"
sidebar_label: "Arraybase"
---

## ArrayBase (Istruzione)

### Formato

**arraybase** [0 o 1](./integerexpressions.md)\
**array base** [0 o 1](./integerexpressions.md)

### Descrizione

Per impostazione predefinita, i valori di un array sono indicizzati con un intero che va da 0 alla lunghezza dell'array meno uno. Questo comportamento può essere modificato con l'istruzione arraybase. Puoi indicare zero (indicizzazione predefinita) oppure 1, per un'indicizzazione che parte da 1 e arriva alla lunghezza dell'array.

### Esempio

    arraybase 1
    ar = {44,55,66,77,88}
    for i = 1 to ar[?]
        ? i, ar[i]
    next i

    1            44
    2            55
    3            66
    4            77
    5            88

## GetArrayBase (Funzione)

### Formato

**getarraybase**\
**getarraybase** ( )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce la base degli array attualmente in vigore — 0 o 1 — come impostata dall'istruzione [ArrayBase](./arraybase.md). Il valore predefinito è 0.

È utile in una [Function](./function.md), in una [Subroutine](./subroutine.md) o in un [modulo](./modules.md) che devono indicizzare correttamente gli array, qualunque sia la base scelta dal programma che li chiama.

### Esempio

    b = getarraybase
    print "indexing starts at " + b

    arraybase 1
    print "indexing starts at " + getarraybase()

visualizzerà

    indexing starts at 0
    indexing starts at 1

### Vedi anche

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [GetArrayBase](./arraybase.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.0.0.0 | Nuovo in questa versione |
