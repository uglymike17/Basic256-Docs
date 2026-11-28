---
title: "Uitdrukkingen"
sidebar_label: "Uitdrukkingen"
---

## Uitdrukkingen

Een uitdrukking kan je zien als een combinatie van constanten (gehele getallen, decimale getallen en strings), functies (ingebouwd of zelf gemaakt) en operatoren, die één enkele waarde oplevert als de uitdrukking uitgerekend wordt.

### Numerieke uitdrukkingen

Numerieke uitdrukkingen zijn in BASIC-256 van twee soorten: 1) gehele getallen en 2) decimale getallen (met drijvende komma). Je maakt ze met [rekenkundige operatoren](./arithmeticoperators.md) en functies, uit [numerieke constanten](./numericconstants.md) en [variabelen](./variables.md).

#### Gehele uitdrukkingen

Gehele uitdrukkingen zijn uitdrukkingen die een geheel getal teruggeven.

Enkele voorbeelden:

| Gehele uitdrukkingen |
|----------------------|
| 10                   |
| ABS(-2345)           |
| int(9.987)           |
| 5\*8                 |

Positieve gehele getallen kan je ook schrijven in het binair (grondtal 2), het octaal (grondtal 8) en het hexadecimaal (grondtal 16). Zet 0b voor een binaire waarde (0b1110 = 14), 0o voor een octale waarde (0o177 = 127) en 0x voor een hexadecimale waarde (0xff = 255).

#### Decimale uitdrukkingen

Uitdrukkingen die een decimaal getal teruggeven, ook als het eindigt op .0, noemen we decimale uitdrukkingen (met drijvende komma).

Enkele voorbeelden:

| Decimale uitdrukkingen |
|------------------------|
| 3/7                    |
| float(56)              |
| sin(2\*pi)             |

Heel grote en heel kleine decimale getallen kan je ook schrijven in de wetenschappelijke E-notatie (toegevoegd in versie 0.9.9.46). <https://nl.wikipedia.org/wiki/Wetenschappelijke_notatie>

| Wetenschappelijke E-notatie |                |
|-----------------------------|----------------|
| E-notatie                   | Decimaal getal |
| 2e0                         | 2              |
| 3e2                         | 300            |
| 1.234e10                    | 12340000000    |
| -5.3e4                      | -53000         |
| 2e-1                        | 0.2            |
| 5.12e-9                     | 0.00000000512  |

### Stringuitdrukkingen

Stringuitdrukkingen geven tekst terug. Je maakt ze met de [stringoperatoren](./stringoperators.md) en de functies die tekst teruggeven, uit [stringconstanten](./stringconstants.md) en [variabelen](./variables.md). Zie [Stringuitdrukkingen](./stringexpressions.md).

### Booleaanse uitdrukkingen

Booleaanse uitdrukkingen beantwoorden een vraag met waar of onwaar. Je maakt ze met de [vergelijkingsoperatoren](./comparisonoperators.md) en de [logische operatoren](./logicaloperators.md). Er is geen apart booleaans type: waar is het getal 1 en onwaar het getal 0. Zie [Booleaanse uitdrukkingen](./booleanexpressions.md).

### Reguliere uitdrukkingen

[Reguliere uitdrukkingen](./regularexpressions.md) zijn gewone strings, maar ze hebben een speciale vorm die je gebruikt om tekst te zoeken en te vervangen.
