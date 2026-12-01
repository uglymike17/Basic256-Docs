---
title: "Dot"
sidebar_label: "Dot"
---

## Dot (Operatore)

### Formato

[vettoreA](./arrays.md) **dot** [vettoreB](./arrays.md)

restituisce [espressione_decimale](./floatexpressions.md) o [espressione_intera](./integerexpressions.md), a seconda del tipo degli elementi.

### Descrizione

Restituisce il prodotto scalare di due vettori — i due [array](./arrays.md) moltiplicati elemento per elemento e sommati. È zero esattamente quando i due vettori sono perpendicolari.

Entrambi i vettori devono avere lo stesso numero di elementi, ma non serve che abbiano la stessa forma: una riga, una colonna o quello che restituisce [Mat Trn](./mat.md) contano tutti come vettori, perché gli elementi vengono letti nell'ordine in cui sono memorizzati.

Se tutti gli elementi di entrambi i vettori sono numeri interi la risposta è un numero intero, e una frazione in qualunque punto rende la risposta una frazione.

**dot** lega più strettamente di un confronto e meno di **[cross](./cross.md)**, quindi `a dot b cross c` è `a dot (b cross c)` e `a dot b = 0` è `(a dot b) = 0`.

### Esempio

    print {1,2,3} dot {4,5,6}
    print {3,4} dot {3,4}

    # il coseno dell'angolo tra due vettori
    a = {1,0}
    b = {0,1}
    print (a dot b) / (norm(a) * norm(b))

visualizzerà

    32
    25
    0

### Errori

| Errore | Causa |
|----|----|
| 136 | Un operando non è un array. |
| 137 | I due vettori hanno un numero diverso di elementi. |
| 139 | A un elemento del vettore non è mai stato dato un valore. |

### Vedi anche

[Arrays](./arrays.md), [Cross](./cross.md), [Mat](./mat.md), [Norm](./norm.md), [Unit](./unit.md), [Vector Operators](./vectoroperators.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.2 | Nuovo in questa versione |
