---
title: "Maximize"
sidebar_label: "Maximize"
---

## Maximize (Opdracht)

### Formaat

**maximize** ( [booleaanse_uitdrukking](./booleanexpressions.md) )\
**maximize** [booleaanse_uitdrukking](./booleanexpressions.md)

### Beschrijving

Maakt het hoofdvenster van BASIC-256 — het venster met de editor, het Tekst Venster en het Grafisch Venster — vanuit een programma zo groot mogelijk, of zet het terug.

**maximize 1** doet precies wat de knop maximaliseren van het venster doet, en **maximize 0** doet wat de knop herstellen doet: het venster krijgt weer de grootte en de plaats die het had voordat het gemaximaliseerd werd.

De vensters binnenin verdelen de extra ruimte op dezelfde manier als wanneer je zelf maximaliseert: de editor krijgt hoogstens twee derde van de breedte, en het Grafisch Venster en het Tekst Venster delen de rest.

Omdat dit de gewone toestand van het venster is en geen aparte instelling, wordt ze samen met de rest van de vensterafmetingen onthouden als BASIC-256 afsluit, net zoals wanneer je zelf op die knoppen drukt. Een programma dat het venster maximaliseert, laat het dus ook gemaximaliseerd achter voor de volgende keer dat BASIC-256 start. Zet een **maximize 0** aan het einde van je programma als je dat niet wilt.

Anders dan [EditVisible](./editvisible.md), [GraphVisible](./graphvisible.md) en [OutputVisible](./outputvisible.md), die de deelvensters binnen het hoofdvenster tonen en verbergen, verandert **maximize** het hoofdvenster zelf. Je kan ze samen gebruiken — verberg de deelvensters die je niet nodig hebt, en maximaliseer dan wat overblijft.

In twee gevallen doet de opdracht niets:

- Een programma dat gestart werd met de [opdrachtregeloptie](./commandline.md) **-f** (**--full**) wordt vergroot tot het hele scherm zonder ooit gemaximaliseerd te worden, dus **maximize 0** vindt daar niets om te herstellen. **maximize 1** werkt wel.
- Een programma dat gestart werd met **-s** (**--silent**) heeft helemaal geen venster op het scherm, dus geen van beide waarden kan iets doen.

### Voorbeeld

    print "het hele scherm vullen"
    editvisible 0
    maximize 1
    pause 2

    print "en terug zoals het was"
    maximize 0
    editvisible 1

### Zie ook

[Command Line Options](./commandline.md), [EditVisible](./editvisible.md), [Graphsize](./graphsize.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md), [MainToolbarVisible](./maintoolbarvisible.md), [Ostype](./ostype.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [System](./system.md), [Version](./version.md)

### Nieuw in deze versie

2.1.0.0
