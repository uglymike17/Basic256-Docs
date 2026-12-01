---
title: "Typeof"
sidebar_label: "Typeof"
---

## TypeOf (Funzione)

### Formato

**typeof** ( espressione )\
**typeof** ( variabile )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Restituisce un numero che rappresenta il tipo del valore passato.

| Valori restituiti |       |                     |
|-----------------|-------|---------------------|
| Costante | Valore | Tipo |
| TYPE_UNASSIGNED | 0     | Variabile non assegnata |
| TYPE_INT        | 1     | Intero              |
| TYPE_FLOAT      | 2     | Numero decimale     |
| TYPE_STRING     | 3     | Stringa             |
| TYPE_ARRAY      | 4     | Variabile array     |
| TYPE_REF        | 5     | Riferimento a variabile |
| TYPE_MAP        | 6     | Map                 |

### Esempio

    print typeof(a)
    print typeof(1)
    print typeof(42.345)
    print typeof("stuff")
    dim b(99)
    print typeof(b)

visualizzerà qualcosa come

    0
    1
    2
    3
    4

### Vedi anche

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Cronologia

|           |                |
|-----------|----------------|
| 1.99.99.8 | Nuovo in questa versione |
| 2.0.0.0 | Aggiunta la map |
