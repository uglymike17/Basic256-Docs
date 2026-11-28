---
title: "Ref"
sidebar_label: "Ref"
---

## Ref (Functie)

### Formaat

subroutine naam_subroutine ( ***ref(**variabele**)**,variabele* )\
call naam_subroutine ( // ref(variabele),variabele// )\
\
function naam_functie ( ***ref(**variabele**)**,variabele* )\
naam_functie ( *ref(variabele),variabele* )\
geeft [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

Standaard worden waarden aan [subroutines](./subroutine.md) en [functies](./function.md) doorgegeven als waarde. Dat betekent dat de waarde die je bij het aanroepen opgeeft, gekopieerd wordt naar een variabele die bij de routine hoort en helemaal lokaal is.\
Met de declaratie **ref()** geef je een verwijzing naar een variabele of tabel door aan de routine. Verandert de routine de waarde van zo'n variabele, dan verandert eigenlijk de oorspronkelijke variabele die je bij het aanroepen gebruikte.

### Voorbeeld

    dim a(10)
    call assignarray(ref(a),10)
    print "total="+totalarray(ref(a),10)
    end

    subroutine assignarray(ref(array), arraylen)
       # vul de elementen van de tabel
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

toont\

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

### Zie ook

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Geschiedenis

|          |                      |
|----------|----------------------|
| 0.9.9.13 | Nieuw in deze versie |
