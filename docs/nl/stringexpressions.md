---
title: "Stringuitdrukkingen"
sidebar_label: "Stringuitdrukkingen"
---

## Stringuitdrukkingen

Een stringuitdrukking is een uitdrukking waarvan de waarde tekst is. Je bouwt ze uit [stringconstanten](./stringconstants.md), [variabelen](./variables.md), de [stringoperatoren](./stringoperators.md) en de vele functies die tekst teruggeven.

### De tekst zelf schrijven

Een stringconstante mag je tussen dubbele aanhalingstekens of tussen enkele aanhalingstekens schrijven. Een constante kan het aanhalingsteken waarmee ze begon niet zelf bevatten en kan niet voorbij het einde van de regel lopen; met de andere soort aanhalingstekens kan je dus een aanhalingsteken in de tekst zetten:

    print "it's a nice day"
    print 'she said "hello"'

toont

    it's a nice day
    she said "hello"

### Tekst aan elkaar plakken

Vier operatoren maken langere strings. De volledige tabel staat op de pagina [Stringoperatoren](./stringoperators.md); als je een uitdrukking leest, is het belangrijk dat drie ervan twee verschillende dingen doen:

|          |                                                                                                                  |
|----------|------------------------------------------------------------------------------------------------------------------|
| Operator | Wat hij doet                                                                                                     |
| ;        | Plakt altijd aan elkaar. Getallen worden eerst tekst.                                                            |
| \+       | Plakt aan elkaar als een van beide kanten een string is, telt op als beide kanten getallen zijn.                 |
| &        | Plakt aan elkaar als een van beide kanten een string is, doet een bitsgewijze EN als beide kanten getallen zijn. |
| \*       | Herhaalt een string een aantal keer.                                                                             |

De keuze wordt gemaakt op het **type** van elke waarde, niet op hoe ze eruitziet. Een string met cijfers is nog altijd een string:

    print 12 + 3
    print "12" + 3
    a = "12" ; 3
    print a

toont

    15
    123
    123

Herhalen werkt met de string links en het aantal rechts. Andersom geschreven is het een vermenigvuldiging, en telt de tekst als nul:

    print "ab" * 3

toont

    ababab

Een aantal herhalingen van nul of minder geeft een lege string.

### Getallen die tekst worden

Als je een getal aan een string plakt, wordt het precies zo omgezet als [String](./string.md) het zou doen, met het aantal cijfers na de komma dat in de Voorkeuren ingesteld is (standaard twaalf). Een berekende waarde verschijnt dus misschien niet met alle cijfers die ze bevat.

### Hoe lang een string mag zijn

Een string kan tot 16777216 tekens bevatten. Een bewerking die een langere string zou maken, meldt een fout, en het resultaat wordt afgekapt tot die lengte.

### Tekst vergelijken

Als je twee strings vergelijkt met =, \<\>, \<, \>, \<= of \>=, krijg je waar of onwaar terug in plaats van tekst; de regels, ook voor wat er gebeurt als je een string met een getal vergelijkt, staan op de pagina [Booleaanse uitdrukkingen](./booleanexpressions.md).

### Functies die tekst teruggeven

[Chr](./chr.md), [Implode](./implode.md), [Left](./left.md), [Lower](./lower.md), [Ltrim](./ltrim.md), [Mid](./mid.md), [Replace](./replace.md), [Right](./right.md), [Rtrim](./rtrim.md), [String](./string.md), [ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToRadix](./toradix.md), [Trim](./trim.md) en [Upper](./upper.md) geven allemaal een string terug. [Instr](./instr.md), [Length](./length.md) en [Asc](./asc.md) krijgen strings, maar geven een getal terug.

Sommige stringfuncties aanvaarden een [reguliere uitdrukking](./regularexpressions.md) in plaats van gewone tekst om naar te zoeken.

### Zie ook

[Asc](./asc.md), [Boolean Expressions](./booleanexpressions.md), [Chr](./chr.md), [Expressions](./expressions.md), [Explode](./explode.md), [Instr](./instr.md), [IsNumeric](./isnumeric.md), [Left](./left.md), [Length](./length.md), [Mid](./mid.md), [Print](./print.md), [Regular Expressions](./regularexpressions.md), [Right](./right.md), [String](./string.md), [String Constants](./stringconstants.md), [String Operators](./stringoperators.md), [Variables](./variables.md)

### Beschikbaarheid

Bestond al in BASIC-256, maar was nooit beschreven — deze pagina was leeg. Geschreven aan de hand van de broncode van het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
