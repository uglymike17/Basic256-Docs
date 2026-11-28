---
title: "Subroutine"
sidebar_label: "Subroutine"
---

## Subroutine (Opdracht)

### Formaat

**subroutine** subroutine_name ( [function_variable_list](./functionvariablelist.md) )\
(tab)[opdracht(en)](./programsyntax.md)\
**end subroutine**

### Beschrijving

Maakt een subroutine (of deelprogramma) die nul of meer waarden krijgt en die waarden verwerkt. Een subroutine geeft geen waarde terug; ze doet gewoon wat je wilt dat ze doet. Een subroutine stopt en geeft de controle terug aan het programma dat haar aanriep ([call](./call.md)) zodra er een opdracht [Return](./return.md) uitgevoerd wordt of de opdracht *End Subroutine* bereikt wordt. Alle variabelen die je in de subroutine gebruikt en die niet eerder als [Global](./global.md) gemaakt werden, zijn lokaal: ze veranderen de waarden in de code die de subroutine aanroept niet.

De lijst met variabelen van een subroutine kan nul of meer variabelen bevatten, gescheiden door komma's. Tabellen en variabelen kan je ook doorgeven als verwijzing, met [Ref](./ref.md).

Je kan subroutines overal in je programma maken, maar niet binnen een andere [Function](./function.md), [Subroutine](./subroutine.md) of een blok ([If/Then](./if.md), [Do/Until](./do.md), …)

### Voorbeeld

    # 100 random circles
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

tekent\
![Cirkels](@site/static/img/wiki/en/subroutine_circle.png)

### Zie ook

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### Geschiedenis

|         |                      |
|---------|----------------------|
| 0.9.9.1 | Nieuw in deze versie |
