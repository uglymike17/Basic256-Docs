---
title: "Ref"
sidebar_label: "Ref"
---

## Ref (Funzione)

### Formato

subroutine nome_subroutine ( ***ref(**variabile**)**,variabile* )\
call nome_subroutine ( *ref(variabile),variabile* )\
\
function nome_funzione ( ***ref(**variabile**)**,variabile* )\
nome_funzione ( *ref(variabile),variabile* )

restituisce [espressione_intera](./integerexpressions.md)

### Descrizione

Per impostazione predefinita i valori vengono passati alle [Subroutine](./subroutine.md) e alle [Function](./function.md) per valore. Questo significa che il valore indicato quando chiami la routine viene copiato in una variabile che appartiene alla routine ed è del tutto locale a essa.\
La dichiarazione **ref()** permette di passare alla routine un riferimento a una variabile o a un array. Quando una routine cambia il valore di una variabile passata per riferimento, la modifica avviene sulla variabile originale usata nella chiamata.

### Esempio

    dim a(10)
    call assignarray(ref(a),10)
    print "total="+totalarray(ref(a),10)
    end

    subroutine assignarray(ref(array), arraylen)
       # imposta gli elementi dell'array
       for t = 0 to arraylen-1
          array[t]= t*t
        print array[t]
       next t
    end subroutine

    function totalarray(ref(array),arraylen)
       totalarray = 0
       for t = 0 to arraylen-1
          totalarray += array[t]
       next t
    end function

mostra

    0
    1
    4
    9
    16
    25
    36
    49
    64
    81
    total=285

### Vedi anche

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Cronologia

|          |                |
|----------|----------------|
| 0.9.9.13 | Nuovo in questa versione |
