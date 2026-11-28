---
title: "Spritepoly"
sidebar_label: "Spritepoly"
---

## Spritepoly (Opdracht)

### Formaat

**spritepoly** *spritenummer*, [variabele\[](./arrays.md)\]\
**spritepoly** ( *spritenummer*, [variabele\[](./arrays.md)\] )\
**spritepoly** *spritenummer*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**spritepoly** ( *spritenummer*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**spritepoly** *spritenummer*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**spritepoly** ( *spritenummer*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )

### Beschrijving

Maakt een sprite uit een lijst met punten die samen een veelhoek vormen. De zijden van de veelhoek worden bepaald door de waarden in de tabel, die na elkaar als paren x,y bewaard zijn. Het aantal punten is de lengte van een eendimensionale tabel gedeeld door 2, of het aantal rijen van een tweedimensionale tabel.

De veelhoek wordt vanzelf in de hoek linksboven van de sprite gezet, dus het maakt niet uit waar hij getekend is — negatieve coördinaten mogen ook. De sprite is net groot genoeg voor de veelhoek en de [penbreedte](./penwidth.md) waarmee hij getekend wordt, want de helft van de dikte van een lijn valt buiten de figuur die ze omlijnt.

Eendimensionale tabellen en lijsten moeten minstens zes waarden hebben, en een even aantal. Een tweedimensionale tabel mag 3 of meer rijen hebben, maar moet twee kolommen hebben.

### Voorbeeld

    # maak een pijl die draait en de muis volgt
    spritedim 1
    color darkblue, blue
    penwidth 2
    spritepoly 0, {15,0, 30,10, 25,10, 25,30, 5,30, 5,10, 0,10}

    color grey
    rect 0,0,500,500
    spriteshow 0
    s = 1
    ds = .1
    r = 0
    while true
       spriteplace 0, mousex, mousey, s, r
       r = r + .1
       if s > 5 or s < 1 then ds = ds * -1
       s = s + ds
       pause .1
    end while

### Zie ook

[Poly](./poly.md), [Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Geschiedenis

|            |                                                                                                              |
|------------|--------------------------------------------------------------------------------------------------------------|
| 0.9.9.70   | Nieuw in deze versie                                                                                         |
| 1.99.99.55 | tweedimensionale lijsten worden ondersteund                                                                  |
| 1.99.99.72 | de \[\] zijn nu verplicht als je een tabelvariabele doorgeeft                                                |
| 2.1.2      | de veelhoek wordt nu juist geplaatst waar hij ook getekend is, en de sprite houdt rekening met de penbreedte |
