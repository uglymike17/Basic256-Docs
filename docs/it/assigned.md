---
title: "Assigned"
sidebar_label: "Assigned"
---

## Assigned (Istruzione)

### Formato

**assigned**([Variabile](./variables.md))\
**assigned**([Variabile_array\[i](./arrayelements.md)\])\
**assigned**([Variabile_array\[riga, colonna](./arrayelements.md)\])\
**assigned**([Variabile_map\[chiave](./mapelements.md)\])

restituisce [espressione_booleana](./booleanexpressions.md)

### Descrizione

Restituisce vero se alla variabile, all'elemento dell'array o all'elemento della map è stato assegnato un valore, e falso se non è stato assegnato o se [Unassign](./unassign.md) lo ha cancellato. Non ferma mai il programma, quindi è il modo per controllare una variabile prima di leggerla. Per una map dice se la chiave è nella map, come fa [*chiave* in *map*](./mapelements.md). Un elemento di un array creato con [Dim](./dim.md) è assegnato, perché DIM lo riempie con 0.

### Esempio

    a = 5
    print assigned(a)
    print assigned(b)
    dim c(3)
    print assigned(c[1])
    unassign c[1]
    print assigned(c[1])
    map ages
    ages["Ann"] = 12
    print assigned(ages["Ann"])
    print assigned(ages["Bob"])

mostra

    1
    0
    1
    0
    1
    0

### Vedi anche

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.0.0.0 | Nuovo in questa versione |
| 2.3.2 | Una chiave che non è nella map restituisce false invece di provocare l’errore 126, "Map key has not been assigned a value" |
