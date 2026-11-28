---
title: "Sort"
sidebar_label: "Sort"
---

## Sort (Opdracht)

### Formaat

#### Een eendimensionale tabel sorteren

**sort** [variabele](./variables.md)\
**sort** [variabele](./variables.md) , *opties*

#### De rijen van een tweedimensionale tabel sorteren

**sort** [variabele](./variables.md) , [kolom](./integerexpressions.md)\
**sort** [variabele](./variables.md) , [kolom](./integerexpressions.md) , *opties*

waarbij *opties* een of meer van **ascending**, **descending** en **ignorecase** zijn, gescheiden door komma's, in elke volgorde. De tabel mag je ook schrijven als [variabele](./variables.md)\[\].

### Beschrijving

Sorteert een tabel ter plaatse: de tabel zelf wordt op volgorde gezet en er wordt niets teruggegeven.

Bij een eendimensionale tabel worden de elementen op volgorde gezet. Bij een tweedimensionale tabel worden de rijen op volgorde gezet, met de waarden in één kolom als sleutel: elke rij verhuist als geheel, zodat een record dat over een rij verdeeld is, bij elkaar blijft. De kolom wordt geteld vanaf [ArrayBase](./arraybase.md), zoals elke andere index. Geef je geen kolom op, dan wordt de eerste kolom gebruikt.

De opties zijn:

| Optie          | Betekenis                                                                                                                                                                   |
|----------------|-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| **ascending**  | Kleinste eerst (oplopend). Dit is de standaard, dus je schrijft het alleen om een programma makkelijker leesbaar te maken.                                                  |
| **descending** | Grootste eerst (aflopend).                                                                                                                                                  |
| **ignorecase** | Vergelijk strings zonder op hoofdletters en kleine letters te letten, zodat "apple" vóór "Banana" komt. Zonder deze optie komen alle hoofdletters vóór alle kleine letters. |

**ascending** en **descending** mag je niet allebei opgeven, en geen enkele optie mag twee keer voorkomen; allebei geven ze een fout bij het compileren van het programma.

#### Wat komt voor wat?

- Getallen worden vergeleken op hun waarde, gehele en decimale getallen samen.
- Strings worden letter per letter vergeleken. Een string met cijfers zoals "10" is nog altijd een string, en wordt niet vergeleken als het getal 10.
- Alle getallen komen vóór alle strings. Met descending is het omgekeerd, dus dan komen de strings eerst.
- Elementen zonder waarde, omdat ze met [Unassign](./unassign.md) gewist werden, gaan altijd naar het einde, of je nu oplopend of aflopend sorteert.

#### Sorteren op meer dan één kolom

Het sorteren is stabiel: rijen waarvan de sleutels gelijk zijn, houden de volgorde die ze hadden. Zo kan je een tabel op twee kolommen sorteren door ze twee keer te sorteren, eerst op de minst belangrijke kolom en dan op de belangrijkste. In het voorbeeld hieronder worden de spelers eerst op naam en dan op score gesorteerd, zodat spelers met dezelfde score in volgorde van naam staan.

#### Fouten

Een [Map](./map.md) sorteren, of een variabele met één losse waarde in plaats van een tabel, geeft fout 84 (ERROR_EXPECTEDARRAY). Een kolom die niet in de tabel zit, geeft fout 15 (ERROR_ARRAYINDEX). Allebei kan je ze opvangen met [Try](./try.md) of [OnError](./onerror.md).

### Voorbeeld

    names = {"pear", "apple", "Fig", "banana"}
    sort names
    print implode(names, ", ")
    sort names, ignorecase
    print implode(names, ", ")
    sort names, descending, ignorecase
    print implode(names, ", ")

    # a two dimensional array: each row is a player and their score
    dim scores(4, 2)
    scores[0,0] = "Wilma"  : scores[0,1] = 30
    scores[1,0] = "Fred"   : scores[1,1] = 35
    scores[2,0] = "Betty"  : scores[2,1] = 30
    scores[3,0] = "Barney" : scores[3,1] = 32

    # hoogste score eerst; spelers met dezelfde score blijven in volgorde van naam
    sort scores, 0
    sort scores, 1, descending
    for row = 0 to 3
       print scores[row,0] + " " + scores[row,1]
    next row

toont

    Fig, apple, banana, pear
    apple, banana, Fig, pear
    pear, Fig, banana, apple
    Fred 35
    Barney 32
    Betty 30
    Wilma 30

### Zie ook

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Implode](./implode.md), [Map](./map.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md)

### Geschiedenis

|       |                      |
|-------|----------------------|
| 2.3.0 | Nieuw in deze versie |
