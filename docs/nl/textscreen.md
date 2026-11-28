---
title: "TextScreen"
sidebar_label: "TextScreen"
---

## TextScreen (Opdracht)

### Formaat

**textscreen** [kolommen](./integerexpressions.md), [rijen](./integerexpressions.md)\
**textscreen** ( [kolommen](./integerexpressions.md), [rijen](./integerexpressions.md) )\
**textscreen** [kolommen](./integerexpressions.md), [rijen](./integerexpressions.md), [vierkant](./integerexpressions.md)\
**textscreen** ( [kolommen](./integerexpressions.md), [rijen](./integerexpressions.md), [vierkant](./integerexpressions.md) )\
**textscreen**

### Beschrijving

Maakt van het tekstuitvoervenster een vast tekenscherm met de grootte die je vraagt -- het soort scherm waarop de thuiscomputers uit de jaren tachtig printten.

Eerst komen de kolommen en dan de rijen, op dezelfde manier als bij [Locate](./locate.md) en het grafische venster: eerst naar rechts, dan naar beneden.

Op een vast scherm is **een kolom echt een kolom**. De tekens staan in een rooster en niet volgens de breedte van de letters, dus een kader getekend met `+`, `-` en `|` sluit mooi, en kolommen met getallen staan netjes onder elkaar, welk lettertype de editor ook gebruikt. Dat is het enige wat [Locate](./locate.md) in het gewone venster niet kan beloven, en de reden waarom je daar zelf om een lettertype met vaste breedte moet vragen.

Het scherm wordt in het venster gepast en gecentreerd, zodat de letters groeien en krimpen als je het venster groter of kleiner maakt, en een programma zich niet moet afvragen hoe groot het venster is. De vakjes houden de vorm die het lettertype ze geeft, hoe je het venster ook versleept -- een cirkel blijft dus een cirkel en een vierkant een vierkant, in plaats van uitgerekt te worden met het kader -- en wat er aan de zijkanten, of boven en onder, overblijft, krijgt dezelfde kleur als de rest van het scherm. [TextFont](./textfont.md) kiest nog altijd de familie, de dikte en het cursief, maar **de grootte die je opgeeft wordt genegeerd** zolang er een scherm ingesteld is -- er past maar één grootte.

### Vierkante vakjes

Een derde argument vraagt om **vierkante vakjes**: vakjes die even hoog als breed zijn. `true`, of elke waarde die niet nul is, zet ze aan; `false` of helemaal niets laat ze uit, en zo begint een scherm ook.

Zonder dat argument heeft een vakje de vorm die het lettertype het geeft -- één teken breed en één hele regel hoog. Een regel moet plaats hebben voor hoofdletters, en voor letters die boven of onder uitsteken, dus bij een typemachinelettertype als Courier New is het vakje bijna twee keer zo hoog als breed, net zoals in een terminal. Dat is goed om te schrijven: de letters van een woord staan dicht bij elkaar en de regels staan comfortabel uit elkaar.

Het is niet goed om te *tekenen*. Een teken dat je gebruikt als stip, baksteen of fiche -- `chr(9679)`, een letter die voor een stuk staat, een cijfer dat voor een tegel staat -- wordt ongeveer even breed als hoog gedrukt, dus in een vakje dat twee keer zo hoog als breed is, lijken de rijen veel verder uit elkaar te staan dan de kolommen. Met vierkante vakjes klopt de afstand: het teken eronder staat even ver als het teken ernaast, zoals op de computers uit de jaren tachtig, waarvan het vakje een vierkant van 8 bij 8 pixels was.

Het lettertype wordt nooit uitgerekt om een vierkant vakje te vullen -- dan zouden de letters vervormen, en dat is net wat het rooster wil vermijden. Het teken houdt zijn eigen verhoudingen en wordt in het vierkant gecentreerd. Het wordt alleen smaller gemaakt als de familie breder is dan het vakje, zodat geen enkel teken in het vakje ernaast uitloopt.

Vierkante vakjes betekenen meestal **kleinere tekens**, want een vierkant vakje is breder dan een tekstvakje en er passen er minder naast elkaar in het venster: de breedte, en niet de hoogte, bepaalt hoe groot de letters kunnen zijn. Tekst op een vierkant scherm lijkt ook ver uit elkaar te staan, omdat elke letter een vierkant krijgt. Gebruik ze voor spelborden, roosters en tekeningen, en laat ze uit voor alles wat vooral uit woorden bestaat.

Print je voorbij de laatste kolom, dan gaat het verder aan het begin van de volgende rij. Print je voorbij de laatste rij, dan schuift het scherm een regel op. Een teken dat alleen het laatste vakje van de laatste rij vult, laat het scherm nog niet opschuiven: het scherm beweegt pas als het *volgende* teken komt, zodat een programma dat het hele scherm beschildert, ook het hele scherm te zien krijgt.

:::warning
**Wat bovenaan wegschuift, is weg.** Een scherm is een scherm en geen boekrol -- precies zoals op de computers die dit nabootst -- dus je kan niet terugschuiven en er wordt geen geschiedenis bewaard. Een programma dat iets in beeld wil houden, print het best op een plek waar het niet overschreven wordt, of gebruikt het gewone venster.
:::

**textscreen** alleen, zonder argumenten, geeft het venster terug aan het gewone scrollende venster, met alles wat vóór de omschakeling geprint werd er nog in. Als een programma start, wordt een scherm ook opgegeven, zodat een programma het volgende nooit een venster met de verkeerde vorm kan doorgeven.

Alles wat je al kent, werkt nog en betekent hetzelfde: [Locate](./locate.md), [TextColor](./textcolor.md), [TextBackground](./textbackground.md), [Cls](./cls.md), [Input](./input.md) en [Print](./print.md), en Kopiëren, Plakken en Afdrukken in de werkbalk.

Twee dingen zijn goed om te weten als je het scherm zelf gebruikt:

- Slepen met de muis selecteert tekst om te kopiëren, en **Alt ingedrukt houden tijdens het slepen selecteert een rechthoek** -- handig om een kader, of één kolom, uit een tekening te halen.
- **Tab komt bij het programma terecht** in plaats van naar het volgende venster te gaan, zodat een programma het kan lezen met [Key](./key.md) en ermee kan springen tussen de velden van een formulier dat het met [Locate](./locate.md) getekend heeft.

[TextChar](./textchar.md) leest een teken terug van het scherm.

### Voorbeeld

    textscreen 40, 25
    textbackground rgb(0,0,60)

    textcolor rgb(255,220,0)
    locate 8, 0
    print "BASIC-256 TEXTSCREEN 40x25";

    # het kader sluit, omdat een kolom een kolom is
    textcolor rgb(0,255,128)
    locate 2, 2
    print "+----------------------------+";
    for r = 3 to 8
       locate 2, r
       print "|                            |";
    next r
    locate 2, 9
    print "+----------------------------+";

    textcolor rgb(255,255,255), rgb(128,0,0)
    locate 5, 5
    print " kolommen zijn echt kolommen ";

    # zelfs een proportionele familie komt op het rooster terecht
    textfont "Segoe UI"
    textcolor rgb(120,200,255)
    locate 4, 7
    print "iiii MMMM iiii MMMM";
    textfont ""

    locate 0, 12
    textcolor rgb(200,200,200)
    print "druk op een toets om terug te gaan naar het gewone venster";
    while key = 0
    end while

    textscreen

### Voorbeeld -- vierkante vakjes voor een spelbord

    # a checkerboard of dots: with square cells the gaps match in both directions
    textscreen 8, 8, true
    textbackground rgb(30,30,60)
    ball$ = chr(9679)

    for r = 0 to 7
       for c = 0 to 7
          locate c, r
          if (r + c) % 2 = 0 then
             textcolor rgb(255,255,255)
          else
             textcolor rgb(90,90,160)
          end if
          print ball$;
       next c
    next r

    # hetzelfde bord zonder de vlag toont het verschil: de rijen staan veel
    # verder uit elkaar dan de kolommen, omdat een tekstvakje een regel hoog is

### Zie ook

[Cls](./cls.md), [Input](./input.md), [Key](./key.md), [KeyPressed](./keypressed.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md)

### Geschiedenis

|     |                      |
|-----|----------------------|
| 2.3 | Nieuw in deze versie |
