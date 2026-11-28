---
title: "For"
sidebar_label: "For"
---

## For / Next (Opdracht)

### Formaat

**for** [variabele](./variables.md) = [start_uitdrukking](./numericexpressions.md) **to** [stop_expression](./numericexpressions.md) \[ **step** [step_expression](./numericexpressions.md) \]\
(tab)[opdracht(en)](./programsyntax.md)\
**next** [variabele](./variables.md)

### Beschrijving

De opdrachten FOR en NEXT gebruik je samen om een opdracht of een groep opdrachten een bepaald aantal keer uit te voeren. De eerste keer dat de opdracht FOR uitgevoerd wordt, krijgt de variabele de waarde [start_uitdrukking](./numericexpressions.md).\
Na elke NEXT wordt de variabele met 1 verhoogd (de standaard), of met [stap_uitdrukking](./numericexpressions.md) als je de STEP gebruikt (die mag je weglaten). Dat gaat door tot de variabele groter is dan [stop_uitdrukking](./numericexpressions.md) bij een positieve stap, of kleiner dan [stop_uitdrukking](./numericexpressions.md) bij een negatieve stap.

### Voorbeeld

    for i = 1 to 5
        print i
    next i

    print "na de for " + i

    for k = 5 to 1 step -1
        ? k
    next

toont

    1
    2
    3
    4
    5
    after the for 6
    5
    4
    3
    2
    1

### Zie ook

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Geschiedenis

|         |                                          |
|---------|------------------------------------------|
| 2.0.0.0 | De variabele bij Next mag je nu weglaten |
