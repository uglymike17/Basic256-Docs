---
title: "Array"
sidebar_label: "Array"
---

## Array

Gli array si creano con il comando [DIM](./dim.md) e si ridimensionano con [REDIM](./redim.md). Possono contenere dati numerici o stringhe. Per accedere a un elemento di un array si usano le parentesi quadre con la posizione intera dell'elemento, contando da zero. Gli array possono anche essere dimensionati e usati con due dimensioni.\
La [lunghezza degli array](./arraylength.md) si può ottenere anche con \[?\] \[?,\] e \[,?\] alla fine della variabile array.

Per impostazione predefinita gli array sono indicizzati con un intero tra 0 e lunghezza_array-1. Se vuoi, puoi cambiare l'intervallo degli indici in 1 .. lunghezza_array con l'istruzione [ArrayBase](./arraybase.md).

### Assegnare valori a un array

Puoi assegnare valori a un array in cinque modi:

1\. Usando l'istruzione [Dim](./dim.md) per riservare spazio per l'array nella memoria del computer e poi assegnando ogni elemento uno per uno.

    dim a(10)
    for t = 0 to a[?]-1
        a[t] = t
    next t

2\. Usando una [lista](./lists.md) per creare e assegnare un array.

    a = {{0,1,2},{3,4,5},{6,7,8}}

oppure

    b[] = {1,2,3,4}

Una lista può essere distribuita su più righe, una riga dell'array per riga di codice, e può contenere un [commento](./rem.md) dentro le graffe.

    a = {{0,1,2},   # la riga in alto
         {3,4,5},
         {6,7,8}}

3\. Usando l'istruzione [Dim](./dim.md) per copiare un array esistente in un altro array.

    a = {1,2,3,4}
    dim b = a[]

4\. Usando le funzioni [Explode](./explode.md) o [Explodex](./explodex.md) per dividere una stringa in un array.

    a = explode("how now brown cow"," ")

5\. Usando l'operatore di assegnazione [fill](./fill.md) (con o senza [dim](./dim.md))

    dim c fill "stuff"
    dim e[] fill 0
    b fill ""
    a[] fill -1

### Aritmetica delle matrici

Un array bidimensionale può essere letto come una matrice di righe per colonne, e le istruzioni [Mat](./mat.md) sommano, sottraggono, moltiplicano, traspongono e invertono interi array con una sola istruzione.

### Passare array di dati alle funzioni e istruzioni del linguaggio

Quando passi un array di dati, per esempio all'istruzione [sound](./sound.md), puoi mettere una coppia di parentesi quadre vuote \[\] dopo il nome della variabile. Questo è stato aggiunto per ridurre la confusione tra una variabile normale e una variabile che contiene un array di valori.

### Cronologia

|            |                                              |
|------------|----------------------------------------------|
| 1.99.99.55 | Aggiunta a dim la copia di un array in un altro |
| 1.99.99.57 | Aggiunto l’operatore di assegnazione fill |
| 1.99.99.72 | Aggiunta la nota sul passaggio di array |
| 2.0.0.0 | Possibilità di cambiare la base degli array |
| 2.1.2 | Le liste che assegnano un array possono occupare più righe |
