---
title: "Sort"
sidebar_label: "Sort"
---

## Sort (Istruzione)

### Formato

#### Ordinare un array unidimensionale

**sort** [variabile](./variables.md)\
**sort** [variabile](./variables.md) , *opzioni*

#### Ordinare le righe di un array bidimensionale

**sort** [variabile](./variables.md) , [colonna](./integerexpressions.md)\
**sort** [variabile](./variables.md) , [colonna](./integerexpressions.md) , *opzioni*

dove *opzioni* è una o più tra **ascending**, **descending** e **ignorecase**, separate da virgole, in qualunque ordine. L'array può anche essere scritto come [variabile](./variables.md)\[\].

### Descrizione

Ordina un array sul posto: è l'array stesso a essere messo in ordine, e non viene restituito nulla.

In un array unidimensionale vengono ordinati gli elementi. In un array bidimensionale vengono ordinate le righe, usando come chiave i valori di una colonna: ogni riga si sposta per intero, così un record memorizzato in una riga resta unito. La colonna si conta a partire da [ArrayBase](./arraybase.md), come qualunque altro indice. Se non si indica la colonna, viene usata la prima.

Le opzioni sono:

| Opzione | Significato |
|--------|---------|
| **ascending** | Dal più piccolo. È il comportamento predefinito, quindi va scritta solo per rendere il programma più leggibile. |
| **descending** | Dal più grande. |
| **ignorecase** | Confronta le stringhe senza tener conto di maiuscole e minuscole, quindi "apple" viene prima di "Banana". Senza questa opzione tutte le maiuscole vengono prima di tutte le minuscole. |

**ascending** e **descending** non possono essere date insieme, e nessuna opzione può essere data due volte; in entrambi i casi si ha un errore quando il programma viene compilato.

#### Che cosa viene prima di cosa

- I numeri si confrontano per valore, interi e decimali insieme.
- Le stringhe si confrontano lettera per lettera. Una stringa di cifre come "10" resta una stringa e non viene confrontata come il numero 10.
- Tutti i numeri vengono prima di tutte le stringhe. Descending inverte questo ordine, quindi le stringhe vengono prima.
- Gli elementi senza valore, perché cancellati con [Unassign](./unassign.md), vanno sempre in fondo, sia in ordine crescente sia decrescente.

#### Ordinare su più di una colonna

L'ordinamento è stabile: le righe con chiavi uguali mantengono l'ordine che avevano prima. Questo significa che una tabella si può ordinare su due colonne ordinandola due volte, prima sulla colonna meno importante e poi su quella più importante. Nell'esempio qui sotto i giocatori vengono ordinati per nome e poi per punteggio, così i giocatori con lo stesso punteggio escono in ordine di nome.

#### Errori

Ordinare una [Map](./map.md), o una variabile che contiene un singolo valore invece di un array, provoca l'errore 84 (ERROR_EXPECTEDARRAY). Una colonna che non è nell'array provoca l'errore 15 (ERROR_ARRAYINDEX). Entrambi si possono intercettare con [Try](./try.md) o [OnError](./onerror.md).

### Esempio

    names = {"pear", "apple", "Fig", "banana"}
    sort names
    print implode(names, ", ")
    sort names, ignorecase
    print implode(names, ", ")
    sort names, descending, ignorecase
    print implode(names, ", ")

    # un array bidimensionale: ogni riga è un giocatore e il suo punteggio
    dim scores(4, 2)
    scores[0,0] = "Wilma"  : scores[0,1] = 30
    scores[1,0] = "Fred"   : scores[1,1] = 35
    scores[2,0] = "Betty"  : scores[2,1] = 30
    scores[3,0] = "Barney" : scores[3,1] = 32

    # punteggio più alto per primo; i giocatori a pari punteggio restano in ordine di nome
    sort scores, 0
    sort scores, 1, descending
    for row = 0 to 3
       print scores[row,0] + " " + scores[row,1]
    next row

visualizzerà

    Fig, apple, banana, pear
    apple, banana, Fig, pear
    pear, Fig, banana, apple
    Fred 35
    Barney 32
    Betty 30
    Wilma 30

### Vedi anche

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Implode](./implode.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md)

### Cronologia

|         |                |
|---------|----------------|
| 2.3.0 | Nuovo in questa versione |
