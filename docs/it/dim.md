---
title: "Dim"
sidebar_label: "Dim"
---

## Dim (Istruzione)

### Formato

#### Creare un array unidimensionale

**dim** [variabile](./variables.md) ( [dimensione_array](./integerexpressions.md) )\
**dim** [variabile](./variables.md) ( [dimensione_array](./integerexpressions.md) ) **fill** [espressione](./expressions.md)\
**dim** [variabile](./variables.md) \[ [dimensione_array](./integerexpressions.md) \]\
**dim** [variabile](./variables.md) \[ [dimensione_array](./integerexpressions.md) \] **fill** [espressione](./expressions.md)

#### Creare un array bidimensionale

**dim** [variabile](./variables.md) ( [numero_righe](./integerexpressions.md) , [numero_colonne](./integerexpressions.md))\
**dim** [variabile](./variables.md) ( [numero_righe](./integerexpressions.md) , [numero_colonne](./integerexpressions.md)) **fill** [espressione](./expressions.md)\
**dim** [variabile](./variables.md) \[ [numero_righe](./integerexpressions.md) , [numero_colonne](./integerexpressions.md)\]\
**dim** [variabile](./variables.md) \[ [numero_righe](./integerexpressions.md) , [numero_colonne](./integerexpressions.md)\] **fill** [espressione](./expressions.md)

#### Usare una lista per creare e riempire un array

**dim** [variabile](./variables.md) = [{ lista ... }](./lists.md)\
**dim** [variabile](./variables.md)\[\] = [{ lista ... }](./lists.md)\
**dim** [variabile](./variables.md) = [{ { lista ... }, { lista ... } ... }](./lists.md)\
**dim** [variabile](./variables.md)\[\] = [{ { lista ... }, { lista ... } ... }](./lists.md)

#### Copiare un array in un altro

**dim** [variabile](./variables.md) = [variabile](./variables.md)\[\]\
**dim** [variabile](./variables.md)\[\] = [variabile](./variables.md)\[\]

#### Riempire un array esistente con un solo valore

**dim** [variabile](./variables.md) **fill** [espressione](./expressions.md)\
**dim** [variabile](./variables.md)\[\] **fill** [espressione](./expressions.md)

### Descrizione

Crea un nuovo array unidimensionale di lunghezza *intero*, oppure un array bidimensionale accessibile per *riga* e *colonna*. Ogni elemento riceve un valore iniziale, così può essere letto subito: una variabile il cui nome termina con **$** viene riempita con la stringa vuota, qualunque altra variabile con il numero intero 0. Puoi aggiungere l'opzione fill per riempire invece tutti gli elementi con un unico valore a tua scelta.\
Il primo elemento di un array ha indice 0 (zero). Gli indici vanno da 0 a lunghezza-1.

L'istruzione **dim** può anche creare un nuovo array che è la copia di un altro array. La forma “DIM var = var” lo fa dimensionando un nuovo array in memoria e copiandovi tutti i dati dell'array originale.

### Esempio

    dim z = {1, 2, 3, 4, 5}
    print z[0] + " " + z[4]

visualizzerà

    1 5

### Secondo esempio

    dim c(4)
    c[0] = "cow"
    c[1] = "brown"
    c[2] = "how"
    c[3] = "now"
    print c[2] + " " + c[3] + " ";
    print c[1] + " " + c[0] + "?"

visualizzerà

    how now brown cow?

### Vedi anche

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### Cronologia

|            |                                                    |
|------------|----------------------------------------------------|
| 1.99.99.55 | Documentazione riordinata e aggiunta la copia di array. |
| 1.99.99.56 | Aggiunta la clausola fill |
| 1.99.99.57 | Aggiunte altre opzioni di riempimento |
| 1.99.99.72 | Aggiunte le \[\] quando si assegna un array da un altro |
| 2.1 | Gli elementi vengono riempiti con 0 (o "" per un nome con $) invece di restare non assegnati |
