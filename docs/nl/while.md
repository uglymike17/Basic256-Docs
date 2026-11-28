---
title: "While"
sidebar_label: "While"
---

## While / End While (Opdracht)

### Formaat

**while** [booleaanse_uitdrukking](./booleanexpressions.md)\
(tab)[opdracht(en)](./programsyntax.md)\
**end while**

### Beschrijving

Voert de [opdracht(en)](./programsyntax.md) in de while-lus uit zolang de [booleaanse_uitdrukking](./booleanexpressions.md) waar is. While / End While voert de opdrachten nul of meer keer uit. De test gebeurt telkens voordat de code in de lus uitgevoerd wordt.

### Voorbeeld

    r = 1
    while r < 6
      print r
      r = r + 1
    end while

toont

    1
    2
    3
    4
    5

### Zie ook

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Geschiedenis

|        |                      |
|--------|----------------------|
| 0.9.4g | Nieuw in deze versie |
