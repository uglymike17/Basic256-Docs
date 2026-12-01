---
title: "Liste"
sidebar_label: "Liste"
---

## Liste di array - valori a 1 e 2 dimensioni

Una lista di array è un insieme unidimensionale di valori separati da virgole e racchiusi tra graffe { }, oppure una lista di liste di array che contiene dati in due dimensioni. Puoi usare le liste di array in molte istruzioni che si aspettano array, e anche per creare array senza l'istruzione dim.

Anche le funzioni [Explode](./explode.md) ed [Explodex](./explodex.md) restituiscono una lista, che si può usare ovunque le liste siano ammesse.

### Esempio

    words = {"how","now","brown","cow"}
    for n = 0 to words[?]-1
     print words[n]
    next n

    sound {{200,200},{400,300},{200,200}}

### Scrivere una lista su più righe

Una lista può occupare tutte le righe che servono per leggerla bene. Dentro le graffe { } la fine di una riga non termina l'istruzione, quindi le righe di una lista bidimensionale si possono scrivere una per riga. Le graffe stesse possono stare su righe proprie, e le righe vuote tra le righe della lista vengono ignorate.

    level = {{1,1,1,1,1},
             {1,0,0,0,1},
             {1,0,2,0,1},
             {1,1,1,1,1}}

Dentro le graffe si può anche scrivere un [commento](./rem.md), per annotare le righe mentre vengono scritte.

    grid = {              # i primi sei numeri interi
       # la riga in alto
       {1,2,3},
       # e la riga in basso
       {4,5,6}
    }

Lo stesso vale per una [lista di map](./maplist.md).

### Cronologia

|  |  |
|----|----|
| 1.99.99.55 | Aggiunte le liste bidimensionali |
| 2.0.0.0 | Chiarita la differenza tra lista di valori (array) e [lista di map - chiavi e valori](./maplist.md) |
| 2.1.2 | Le liste possono essere scritte su più righe, con commenti dentro le graffe |
