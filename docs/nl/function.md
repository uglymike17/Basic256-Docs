---
title: "Function"
sidebar_label: "Function"
---

## Function (Opdracht)

### Formaat

**function** function_name ( [function_variable_list](./functionvariablelist.md) )\
(tab)[opdracht(en)](./programsyntax.md)\
**end function**

### Beschrijving

Maakt een functie die nul of meer waarden krijgt, die waarden verwerkt en een waarde teruggeeft. Een functie kan strings, gehele getallen en decimale getallen teruggeven. Dat doe je met een opdracht [Return](./return.md) met een waarde, of door de naam van de functie een waarde te geven en de opdracht *End Function* te laten uitvoeren. Alle variabelen die je in de functie gebruikt, zijn lokaal: ze veranderen de waarden in de code die de functie aanroept niet.

De lijst met variabelen van een functie kan nul of meer variabelen bevatten, gescheiden door komma's. Tabellen en variabelen kan je ook doorgeven als verwijzing, met [Ref](./ref.md).

Je kan functies overal in je programma maken, maar niet binnen een andere functie, een [Subroutine](./subroutine.md) of een blok ([If/Then](./if.md), [Do/Until](./do.md), …)

### Voorbeeld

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

toont\

    HelloHello
    18
    9

### Zie ook

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Geschiedenis

|          |                                       |
|----------|---------------------------------------|
| 0.9.9.1  | Nieuw in deze versie                  |
| 1.99.99. | Type van variabele/functie weggehaald |
