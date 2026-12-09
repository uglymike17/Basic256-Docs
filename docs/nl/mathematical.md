---
title: "Wiskundige functies"
sidebar_label: "Wiskundige functies"
---

## Wiskundige functies (overzicht)

Je computer is een supersnelle rekenmachine. Op deze pagina vind je alle functies om mee te rekenen: afronden, machten en wortels, hoeken en toevalsgetallen. Daaronder staat de module `math.kbs`, met nog meer handige rekenhulpjes. Klik op een naam om de volledige uitleg met een voorbeeld te lezen.

Lees je hier iets wat je op school nog niet gezien hebt? Geen probleem. Je kan die functies laten liggen tot je ze nodig hebt.

Gewoon optellen, aftrekken, vermenigvuldigen en delen doe je met de tekens `+`, `-`, `*` en `/`. Die en de andere rekentekens staan op de pagina [Operatoren](./operators.md).

### Afronden en omzetten

| Functie | Wat doet het |
|----|----|
| [Abs](./abs.md) | De absolute waarde: het getal zonder minteken. |
| [Ceil](./ceil.md) | Rondt af naar boven. |
| [Float](./float.md) | Maakt van een waarde een decimaal getal. |
| [Floor](./floor.md) | Rondt af naar beneden. |
| [Int](./int.md) | Maakt van een waarde een geheel getal. |
| [IsNumeric](./isnumeric.md) | Is deze waarde (of deze string) een getal? |
| [Round](./round.md) | Rondt af naar het dichtstbijzijnde getal, of op een aantal cijfers na de komma. |

### Machten, wortels en logaritmen

| Functie | Wat doet het |
|----|----|
| [Exp](./exp.md) | *e* tot de macht *x*. |
| [Log](./log.md) | Het natuurlijk logaritme. |
| [Log10](./log10.md) | Het logaritme met grondtal 10. |
| [Sqr](./sqr.md) | De vierkantswortel. |

### Hoeken (goniometrie)

BASIC-256 rekent hoeken in **radialen**. Een hele cirkel is 2 × pi radialen, of 360 graden. [Degrees](./degrees.md) en [Radians](./radians.md) rekenen om.

| Functie | Wat doet het |
|----|----|
| [Acos](./acos.md) | De boogcosinus: welke hoek heeft deze cosinus? |
| [Asin](./asin.md) | De boogsinus: welke hoek heeft deze sinus? |
| [Atan](./atan.md) | De boogtangens: welke hoek heeft deze tangens? |
| [Cos](./cos.md) | De cosinus van een hoek. |
| [Degrees](./degrees.md) | Zet radialen om in graden. |
| [Radians](./radians.md) | Zet graden om in radialen. |
| [Sin](./sin.md) | De sinus van een hoek. |
| [Tan](./tan.md) | De tangens van een hoek. |

### Toeval

| Functie | Wat doet het |
|----|----|
| [Noise](./noise.md) | Een "vloeiend toevallig" getal tussen -1 en 1, handig voor landschappen en wolken. |
| [Rand](./rand.md) | Een toevalsgetal van 0 tot (net niet) 1. |
| [Seed](./seed.md) | Laat [Rand](./rand.md) altijd dezelfde reeks toevalsgetallen geven. |

### Nog meer rekenen

- **Vectoren en matrices:** [Cross](./cross.md), [Dot](./dot.md), [Mat](./mat.md), [Norm](./norm.md), [Unit](./unit.md)
- **Omzetten tussen talstelsels** (binair, hexadecimaal, ...): [FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md), [ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### De module math.kbs

BASIC-256 heeft ook een [module](./modules.md) met nog meer rekenhulpjes: `math.kbs`. Die hoort niet bij de taal zelf. Je voegt ze toe met één regel bovenaan je programma:

    include "math.kbs"

Daarna kan je al haar functies gebruiken. Je hoeft het bestand niet zelf te kopiëren: BASIC-256 vindt het bij zijn eigen modules, waar je programma ook bewaard is.

Elke functie van de module begint met `ma_`. Zo kan een naam uit de module nooit botsen met een woord van de taal of met een functie die je zelf schreef. Wil je in je programma zien wat er in de module zit, schrijf dan:

    include "math.kbs"
    call ma_help()

Een voorbeeld:

    include "math.kbs"

    print ma_hypot(3, 4)            # 5.0 -- de schuine zijde van een driehoek
    print ma_clamp(15, 0, 10)       # 10  -- binnen 0 tot 10 gehouden
    print ma_randint(1, 6)          # een dobbelsteen: 1 tot en met 6
    print ma_map(5, 0, 10, 0, 100)  # 50.0 -- van 0..10 omgerekend naar 0..100

**Hulpjes voor tabellen**

| Functie | Wat doet het |
|----|----|
| `ma_sumarr(a)` | Het totaal van alle elementen van tabel *a*. |
| `ma_avgarr(a)` | Het gemiddelde van tabel *a*. |
| `ma_minarr(a)` | Het kleinste element van tabel *a*. |
| `ma_maxarr(a)` | Het grootste element van tabel *a*. |

**Hulpjes voor losse getallen**

| Functie | Wat doet het |
|----|----|
| `ma_min(a, b)`, `ma_max(a, b)` | De kleinste / grootste van twee waarden. |
| `ma_hypot(a, b)` | De lengte van de schuine zijde, `sqr(a*a + b*b)`. |
| `ma_dist(x1, y1, x2, y2)` | De afstand tussen de punten (*x1*, *y1*) en (*x2*, *y2*). |
| `ma_clamp(x, lo, hi)` | *x*, maar binnen *lo* .. *hi* gehouden. |
| `ma_wrap(x, lo, hi)` | *x* rondgewikkeld zodat *lo* <= *x* < *hi*, bijvoorbeeld `ma_wrap(hoek, 0, 2 * pi)`. |
| `ma_lerp(a, b, t)` | Een waarde tussen *a* en *b*: *a* bij *t* = 0, *b* bij *t* = 1. |
| `ma_map(x, a1, a2, b1, b2)` | *x* omgerekend van het bereik *a1* .. *a2* naar *b1* .. *b2*. |
| `ma_sign(x)` | -1, 0 of 1, naargelang *x* negatief, nul of positief is. |
| `ma_fmod(a, b)` | De rest van *a* / *b* voor decimale getallen; heeft het teken van *a*. |
| `ma_cbrt(x)` | De derdemachtswortel, ook van een negatief getal. |
| `ma_atan2(y, x)` | De hoek van het punt (*x*, *y*) in radialen, van net boven -pi tot pi. Let op de volgorde: eerst *y*, dan *x*. |

**Toevalsgetallen**

| Functie | Wat doet het |
|----|----|
| `ma_randint(lo, hi)` | Een toevallig geheel getal van *lo* tot en met *hi*. |
| `ma_gaussian(mean, sd)` | Een toevalsgetal volgens de normale verdeling, met het gemiddelde *mean* en de standaardafwijking *sd*. |

Meer over modules, en waar BASIC-256 ze zoekt, lees je op de pagina [Modules](./modules.md).

------------------------------------------------------------------------

[Begin](./start.md)
