---
title: "Foreach"
sidebar_label: "Foreach"
---

## For Each / Next (Opdracht)

### Formaat

**for each** [variabele](./variables.md) **in** [tabel](./arrays.md)\
(tab)[opdracht(en)](./programsyntax.md)\
**next** [variabele](./variables.md)

**for each** [sleutel](./variables.md) **in** [map](./maps.md)\
(tab)[opdracht(en)](./programsyntax.md)\
**next** [variabele](./variables.md)

**for each** [sleutel](./variables.md) **-\>** [waarde](./variables.md) **in** [map](./maps.md)\
(tab)[opdracht(en)](./programsyntax.md)\
**next** [variabele](./variables.md)

### Beschrijving

De opdrachten FOREACH en NEXT gebruik je om alle elementen van een lijst, een tabel of een map te overlopen. Elk element komt om de beurt in de variabele terecht.

Is de tabel tweedimensionaal, dan worden eerst de kolommen van rij één overlopen, dan die van rij twee…

### Voorbeeld

    for each i in {1,2,3,4}
        print i
    next i
    x = {'a','b','c'}
    for each i in x
        print i
    next i

toont

    1
    2
    3
    4
    a
    b
    c

### Zie ook

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Geschiedenis

|         |                      |
|---------|----------------------|
| 2.0.0.0 | Nieuw in deze versie |
