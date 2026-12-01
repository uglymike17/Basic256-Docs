---
title: "Norm"
sidebar_label: "Norm"
---

## Norm (Funzione)

### Formato

**norm** ( [vettore](./arrays.md) )

restituisce [espressione_decimale](./floatexpressions.md).

### Descrizione

Restituisce la lunghezza di un vettore contenuto in un [array](./arrays.md) — la radice quadrata della somma dei quadrati dei suoi elementi, che è la stessa cosa della radice quadrata di **v [dot](./dot.md) v**.

Va bene qualunque numero di elementi, e la forma non conta: gli elementi vengono letti nell'ordine in cui sono memorizzati, quindi una riga, una colonna o quello che restituisce [Mat Trn](./mat.md) contano tutti come vettori.

La risposta è sempre un numero decimale, anche quando viene intera, perché una radice quadrata non è un numero intero se non per caso.

**norm** dà la lunghezza; **[unit](./unit.md)** dà la direzione.

### Esempio

    print norm({3,4})
    print norm({2,3,6})
    print norm({0,0,0})

    # una lunghezza è la radice quadrata del prodotto scalare di un vettore con se stesso
    v = {1,2,3}
    print norm(v)
    print sqr(v dot v)

visualizzerà

    5.0
    7.0
    0.0
    3.74165738677
    3.74165738677

### Errori

| Errore | Causa |
|----|----|
| 136 | Il valore passato non è un array. |
| 139 | A un elemento del vettore non è mai stato dato un valore. |

### Vedi anche

[Arrays](./arrays.md), [Cross](./cross.md), [Dot](./dot.md), [Sqr](./sqr.md), [Unit](./unit.md), [Vector Operators](./vectoroperators.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.2 | Nuovo in questa versione |
