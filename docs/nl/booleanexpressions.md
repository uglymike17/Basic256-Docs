---
title: "Booleaanse uitdrukkingen"
sidebar_label: "Booleaanse uitdrukkingen"
---

## Booleaanse uitdrukkingen

Een booleaanse uitdrukking is een uitdrukking die een vraag met waar of onwaar beantwoordt.

BASIC-256 heeft geen apart booleaans type. Waar is het gehele getal **1** en onwaar het gehele getal **0** (zie [Booleaanse constanten](./booleanconstants.md)), dus een booleaanse uitdrukking is een gehele uitdrukking waarvan de waarde toevallig een van die twee is. Je kan het antwoord dus in een variabele bewaren, printen of zelfs optellen.

    print 3 > 2
    print 3 = 2
    print (3 > 2) + (4 > 3)

toont

    1
    0
    2

Booleaanse uitdrukkingen bouw je met [vergelijkingsoperatoren](./comparisonoperators.md), [logische operatoren](./logicaloperators.md), de constanten **true** en **false**, en elke functie die een vraag met waar of onwaar beantwoordt, zoals [Exists](./exists.md) of [IsNumeric](./isnumeric.md).

### Wanneer een waarde als waar telt

Overal waar een waarde waar of onwaar verwacht wordt — in een [If](./if.md), een [While](./while.md) of een [Until](./do.md), of aan een van beide kanten van NOT, AND, OR en XOR — mag je elke waarde gebruiken. Ze wordt zo beoordeeld:

|                                          |                                                                                                                |
|------------------------------------------|----------------------------------------------------------------------------------------------------------------|
| Waarde                                   | Telt als                                                                                                       |
| Een geheel getal                         | Waar als het niet nul is.                                                                                      |
| Een decimaal getal                       | Waar als het meer dan 0.00000001 van nul verschilt. Een kleiner getal, zoals 0.000000001, telt als **onwaar**. |
| Een string                               | Waar als hij niet leeg is. Elke string die niet leeg is, is waar, ook “0” en “false”.                          |
| Een variabele die nooit een waarde kreeg | Onwaar.                                                                                                        |
| Een tabel of een map                     | Niet toegelaten. Het programma stopt met “Unable to convert to a Boolean”.                                     |

### Hoe twee waarden vergeleken worden

Wat een vergelijking precies vergelijkt, hangt af van het type van de twee waarden:

|                      |                                                                                                             |
|----------------------|-------------------------------------------------------------------------------------------------------------|
| Beide waarden        | Worden vergeleken                                                                                           |
| Twee gehele getallen | Precies.                                                                                                    |
| Twee strings         | Teken per teken, met de tekencodes. Hoofdletters en kleine letters zijn verschillend, en “Z” komt vóór “a”. |
| Iets anders          | Als decimale getallen, en ze tellen als gelijk als ze niet meer dan 0.00000001 verschillen.                 |

De laatste rij geldt ook voor een string die je met een getal vergelijkt: de string wordt eerst omgezet naar een getal, en een string die geen getal is, telt als 0 en meldt “Unable to convert to a number”.

    print "10" = 10
    print "abc" < "abd"
    print "Z" < "a"
    print 0.1 + 0.2 = 0.3

toont

    1
    1
    1
    1

De laatste regel is niet wat de meeste programmeertalen geven. 0.1 + 0.2 is binair niet precies 0.3, maar het verschil is veel kleiner dan 0.00000001, dus BASIC-256 noemt de twee gelijk.

### Beide kanten worden altijd uitgerekend

AND en OR stoppen niet vroeg. Beide kanten worden uitgerekend voordat de operator toegepast wordt, ook als de linkerkant het antwoord al bepaald heeft. Een functie die rechts van een AND staat, wordt dus altijd aangeroepen.

### Niet hetzelfde als de bitoperatoren

NOT, AND, OR en XOR werken op de waarheid van een hele waarde. De [bitsgewijze operatoren](./bitwiseoperators.md) werken op de afzonderlijke bits van een getal. Je kan ze niet zomaar verwisselen:

    print 6 and 3
    print 6 & 3

toont

    1
    2

Zes en drie zijn allebei niet nul, dus allebei waar, en “6 and 3” is waar. De bits van zes (110) en drie (011) hebben maar één bit gemeen, dus “6 & 3” is twee.

### Zie ook

[Bitwise Operators](./bitwiseoperators.md), [Boolean Constants](./booleanconstants.md), [Case](./case.md), [Comparison Operators](./comparisonoperators.md), [Do / Until](./do.md), [Expressions](./expressions.md), [If](./if.md), [IsNumeric](./isnumeric.md), [Logical Operators](./logicaloperators.md), [String Expressions](./stringexpressions.md), [Variables](./variables.md), [While](./while.md)

### Beschikbaarheid

Bestond al in BASIC-256, maar was nooit beschreven — deze pagina was leeg. Geschreven aan de hand van de broncode van het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256).
