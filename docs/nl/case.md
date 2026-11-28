---
title: "Case"
sidebar_label: "Case"
---

## Begin Case / Case / End Case (Opdracht)

### Formaat

**begin case**\
(tab)**case** [booleaanse_uitdrukking](./booleanexpressions.md)\
(tab)(tab)[opdracht(en)](./programsyntax.md)\
(tab)**case** [booleaanse_uitdrukking](./booleanexpressions.md)\
(tab)(tab)[opdracht(en)](./programsyntax.md)\
(tab)**else**\
(tab)(tab)[opdracht(en)](./programsyntax.md)\
**end case**

### Beschrijving

Met de structuur **case** kan je meerdere voorwaarden na elkaar testen. Alleen de eerste voorwaarde die waar is, wordt uitgevoerd; alle andere worden overgeslagen. Staat er als laatste voorwaarde een **else** (die mag je weglaten), dan wordt die uitgevoerd als geen enkele andere voorwaarde waar is.

### Voorbeeld

    for t = 1 to 10
       begin case
          case t < 3
             print t + " is kleiner dan 3"
          case t < 7
             print t + " is kleiner dan 7, maar 3 of groter"
          else
             print t +  " is 7 or larger"
       end case
    next t

toont:

    1 is less than 3
    2 is less than 3
    3 is less than 7 but 3 or larger
    4 is less than 7 but 3 or larger
    5 is less than 7 but 3 or larger
    6 is less than 7 but 3 or larger
    7 is 7 or larger
    8 is 7 or larger
    9 is 7 or larger
    10 is 7 or larger

### Zie ook

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Geschiedenis

|         |                      |
|---------|----------------------|
| 1.0.0.9 | Nieuw in deze versie |
