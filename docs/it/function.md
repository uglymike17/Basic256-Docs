---
title: "Function"
sidebar_label: "Function"
---

## Function (Istruzione)

### Formato

**function** nome_funzione ( [lista_variabili_funzione](./functionvariablelist.md) )\
(tab)[istruzione/i](./programsyntax.md)\
**end function**

### Descrizione

Crea una funzione che riceve zero o più valori, li elabora e restituisce un valore. Una funzione può restituire stringhe, interi e numeri decimali; il valore viene restituito eseguendo un'istruzione [Return](./return.md) con un valore, oppure assegnando un valore al nome della funzione e lasciando che venga eseguita l'istruzione *End Function*. Tutte le variabili usate dentro la funzione sono locali alla funzione e non modificano i valori nel codice che la chiama.

Le variabili della funzione sono un elenco di zero o più variabili separate da virgole. Array e variabili possono essere passati per riferimento con la definizione [Ref](./ref.md).

Le funzioni possono essere definite in qualunque punto del programma, ma non dentro un'altra funzione, una [Subroutine](./subroutine.md) o un blocco di controllo ([If/Then](./if.md), [Do/Until](./do.md), …).

### Esempio

    print double("Hello")
    print double(9)
    print triple(3)
    end

    function double(a)
       double = a + a
    end function

    function triple(b)
       return b * 3
    end function

visualizzerà

    HelloHello
    18
    9

### Vedi anche

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Cronologia

|          |                                |
|----------|--------------------------------|
| 0.9.9.1 | Nuovo in questa versione |
| 1.99.99. | Rimosso il tipo di variabile/funzione |
