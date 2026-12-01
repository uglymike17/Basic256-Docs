---
title: "Subroutine"
sidebar_label: "Subroutine"
---

## Subroutine (Istruzione)

### Formato

**subroutine** nome_subroutine ( [lista_variabili_funzione](./functionvariablelist.md) )\
(tab)[istruzione/i](./programsyntax.md)\
**end subroutine**

### Descrizione

Crea una subroutine (o sottoprogramma) che riceve zero o più valori e li elabora. Una subroutine non restituisce alcun valore; fa semplicemente ciò che le chiedi. L'esecuzione di una subroutine termina, e il controllo torna al programma che l'ha “chiamata” ([call](./call.md)), quando viene eseguita un'istruzione [Return](./return.md) o quando si arriva all'istruzione *End Subroutine*. Tutte le variabili usate dentro la subroutine che non sono state dichiarate prima come [Global](./global.md) sono locali alla subroutine e non modificano i valori nel codice chiamante.

Le variabili della subroutine sono un elenco di zero o più variabili separate da virgole. Array e variabili possono essere passati per riferimento con la definizione [Ref](./ref.md).

Le subroutine si possono definire in qualunque punto del programma, ma non dentro un'altra [Function](./function.md), un'altra [Subroutine](./subroutine.md) o un blocco di controllo ([If/Then](./if.md), [Do/Until](./dountil.md), …).

### Esempio

    # 100 cerchi casuali
    clg
    for x = 1 to 100
       call draw()
    next x
    end

    function rnd(n)
       rnd = int(rand*n)
    end function

    subroutine draw()
       color rgb(rnd(256),rnd(256),rnd(256))
       circle rnd(graphwidth), rnd(graphheight), rnd(graphwidth/10)
    end subroutine

disegna\
![Cerchi](@site/static/img/wiki/en/subroutine_circle.png)

### Vedi anche

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Cronologia

|         |                |
|---------|----------------|
| 0.9.9.1 | Nuovo in questa versione |
