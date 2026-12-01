---
title: "Cross"
sidebar_label: "Cross"
---

## Cross (Operatore)

### Formato

[vettoreA](./arrays.md) **cross** [vettoreB](./arrays.md)

restituisce un [array](./arrays.md) quando entrambi i vettori hanno tre elementi, e una [espressione_decimale](./floatexpressions.md) o [espressione_intera](./integerexpressions.md) quando entrambi ne hanno due.

### Descrizione

Restituisce il prodotto vettoriale di due vettori contenuti in [array](./arrays.md).

Quando entrambi i vettori hanno **tre** elementi, la risposta è il vettore perpendicolare a entrambi, e prende la forma del vettore di sinistra — una riga dà una riga, una colonna dà una colonna.

Quando entrambi i vettori hanno **due** elementi, la risposta è un solo numero: quello che sarebbe il terzo elemento della risposta tridimensionale. Il suo segno dice in che verso ruotano i due vettori, ed è così che un programma bidimensionale trova un momento torcente, un verso di avvolgimento, o da quale lato di una retta cade un punto. È zero quando i due vettori sono paralleli.

Entrambi i vettori devono avere lo stesso numero di elementi, e quel numero deve essere due o tre. Se tutti gli elementi di entrambi sono numeri interi, la risposta è fatta di numeri interi.

**cross** lega più strettamente di **[dot](./dot.md)**, quindi `a cross b dot c` è `(a cross b) dot c` e `a dot b cross c` è `a dot (b cross c)`.

### Esempio

    c = {1,2,3} cross {4,5,6}
    print c[0,0]; ","; c[0,1]; ","; c[0,2]
    print c dot {1,2,3}

    print {3,4} cross {5,6}
    print {2,4} cross {1,2}

visualizzerà

    -3,6,-3
    0
    -2
    0

Lo zero della seconda riga è il prodotto vettoriale perpendicolare ai vettori che lo hanno generato, e lo zero dell'ultima viene da due vettori paralleli.

### Errori

| Errore | Causa |
|----|----|
| 136 | Un operando non è un array. |
| 137 | I due vettori hanno un numero diverso di elementi. |
| 138 | I vettori hanno un numero di elementi diverso da due o tre. |
| 139 | A un elemento del vettore non è mai stato dato un valore. |

### Vedi anche

[Arrays](./arrays.md), [Dot](./dot.md), [Mat](./mat.md), [Norm](./norm.md), [Unit](./unit.md), [Vector Operators](./vectoroperators.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.2 | Nuovo in questa versione |
