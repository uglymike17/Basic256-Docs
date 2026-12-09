---
title: "Modules"
sidebar_label: "Modules"
---

## Modules

Een **module** is een gewoon BASIC-256-bronbestand (`.kbs`) met functies en subroutines die je met de opdracht [Include](./include.md) in een programma haalt. In plaats van dezelfde hulproutines in elk programma te kopiëren, bewaar je ze in één bestand en voeg je dat in:

    include "math.kbs"

De `include` gebeurt **tijdens het compileren** — als je op Uitvoeren drukt, wordt de tekst van de module in je programma gezet voordat het uitgevoerd wordt, precies alsof je die zelf getypt had. Alles wat de module maakt (functies, subroutines en de variabelen die ze een waarde geeft), kan je daarna in de rest van je programma gebruiken.

### Waar modules gezocht worden

Schrijf je `include "math.kbs"`, dan zoekt BASIC-256 het bestand op drie plaatsen, in deze volgorde:

1. Het pad precies zoals je het schreef (ten opzichte van het programma, of een absoluut pad).
2. Naast het programma BASIC-256 zelf (de map met het uitvoerbare bestand).
3. De map **Modules** die bij BASIC-256 hoort.

Door die derde stap kan je de modules die bij BASIC-256 horen — `math.kbs`, `turtle.kbs` en `toolkit.kbs` — gewoon bij hun naam invoegen in elk programma, waar dat programma ook bewaard is. Je eigen modulebestanden kan je in die map zetten, of naast je programma bewaren en invoegen met een relatief pad.

Een opdracht `include` moet alleen op haar regel staan, en includes mogen tot tien niveaus diep in elkaar zitten.

### Waarom elke naam een voorvoegsel heeft

Elke functie en subroutine in een meegeleverde module begint met twee letters en een liggend streepje, die de module noemen waar ze vandaan komt:

| Voorvoegsel | Module        | Voorbeeld                                 |
|-------------|---------------|-------------------------------------------|
| `ma_`       | `math.kbs`    | `ma_clamp(x, 0, 255)`                     |
| `tu_`       | `turtle.kbs`  | `call tu_forward(100)`                    |
| `tk_`       | `toolkit.kbs` | `call tk_button(10, 10, 80, 24, "OK", 0)` |

De reden is dat een ingevoegde module geen eigen naamruimte heeft. Haar tekst wordt in je programma geplakt, dus haar routines en de jouwe zitten allemaal in **één gedeelde lijst met namen** — en in BASIC-256 staan je variabelen ook in die lijst, want een functie en een variabele kunnen niet dezelfde naam hebben. Zonder voorvoegsel neemt elke routine die een module toevoegt jou een naam af:

- een programma dat een module met `max` invoegt, kan geen eigen `max` schrijven en `max` ook niet als variabele gebruiken;
- twee modules die allebei een routine `help` of `reset` willen, zouden nooit in hetzelfde programma kunnen;
- elke nieuwe module die bij BASIC-256 komt, zou programma's kunnen breken die al een van haar namen gebruikten.

Een voorvoegsel lost die drie problemen in één keer op. Namen als `ma_max` of `tu_reset` kom je niet per ongeluk in een programma tegen, de modules kunnen niet met elkaar botsen, en er kunnen later nieuwe modules bijkomen — elk met hun eigen twee letters — zonder dat de namen van de oude veranderen. Het maakt een programma ook makkelijker te lezen: `ma_lerp` vertelt je in één oogopslag dat de routine geen deel van de taal is, en uit welke `include` ze komt.

Schrijf je zelf modules, volg dan dezelfde regel: kies een kort voorvoegsel dat geen enkele meegeleverde module gebruikt, en zet het voor elke routine en elke globale variabele die de module maakt.

### Een module vragen wat erin zit

Elke meegeleverde module heeft een hulproutine die haar inhoud print in het [Tekst Venster](./textoutputwindow.md):

    include "math.kbs"
    call ma_help()

| Module        | Hulproutine      |
|---------------|------------------|
| `math.kbs`    | `call ma_help()` |
| `turtle.kbs`  | `call tu_help()` |
| `toolkit.kbs` | `call tk_help()` |

### De module math

`math.kbs` voegt veelgebruikte rekenhulpjes toe die verder bouwen op de ingebouwde functies van de taal ([Abs](./abs.md), [Atan](./atan.md), [Sqr](./sqr.md), [Rand](./rand.md) en de rest). Als je haar invoegt, kan je al haar functies gebruiken:

    include "math.kbs"

    print ma_hypot(3, 4)            # 5.0 -- de schuine zijde van een driehoek
    print ma_clamp(15, 0, 10)       # 10  -- binnen 0 tot 10 gehouden
    print ma_randint(1, 6)          # een dobbelsteen: 1 tot en met 6
    print ma_map(5, 0, 10, 0, 100)  # 50.0 -- van 0..10 omgerekend naar 0..100

**Hulpjes voor tabellen**

| Functie        | Doel                                    |
|----------------|-----------------------------------------|
| `ma_sumarr(a)` | totaal van alle elementen van tabel *a* |
| `ma_avgarr(a)` | rekenkundig gemiddelde van tabel *a*    |
| `ma_minarr(a)` | kleinste element van tabel *a*          |
| `ma_maxarr(a)` | grootste element van tabel *a*          |

**Hulpjes voor losse getallen**

| Functie                        | Doel                                                                                               |
|--------------------------------|----------------------------------------------------------------------------------------------------|
| `ma_min(a, b)`, `ma_max(a, b)` | kleinste / grootste van twee waarden                                                               |
| `ma_hypot(a, b)`               | lengte van de schuine zijde, `sqrt(a*a + b*b)`                                                     |
| `ma_dist(x1, y1, x2, y2)`      | afstand tussen de punten (*x1*, *y1*) en (*x2*, *y2*)                                              |
| `ma_clamp(x, lo, hi)`          | *x* binnen het bereik *lo* .. *hi* gehouden                                                        |
| `ma_wrap(x, lo, hi)`           | *x* rondgewikkeld in *lo* <= *x* < *hi*, bijvoorbeeld `ma_wrap(angle, 0, 2 * pi)`                  |
| `ma_lerp(a, b, t)`             | lineaire interpolatie: *a* bij *t* = 0, *b* bij *t* = 1                                            |
| `ma_map(x, a1, a2, b1, b2)`    | *x* omgerekend van het bereik *a1* .. *a2* naar *b1* .. *b2*                                       |
| `ma_sign(x)`                   | -1, 0 of 1, naargelang *x* negatief, nul of positief is                                            |
| `ma_fmod(a, b)`                | rest van *a* / *b* bij decimale getallen; houdt de breuk en heeft het teken van *a*                |
| `ma_cbrt(x)`                   | derdemachtswortel, ook voor een negatieve *x*                                                      |
| `ma_atan2(y, x)`               | hoek van het punt (*x*, *y*) in radialen, van net boven -pi tot pi — let op de volgorde (*y*, *x*) |

**Toevalsgetallen**

| Functie                 | Doel                                                                                          |
|-------------------------|-----------------------------------------------------------------------------------------------|
| `ma_randint(lo, hi)`    | toevallig geheel getal van *lo* tot en met *hi*                                               |
| `ma_gaussian(mean, sd)` | normaal verdeeld toevalsgetal met het opgegeven gemiddelde en de opgegeven standaardafwijking |

### De module turtle

`turtle.kbs` voegt een schildpad toe: een denkbeeldige pen die je bestuurt met opdrachten als *ga vooruit* en *draai naar rechts*, in plaats van coördinaten uit te rekenen.

    include "turtle.kbs"

    for n = 1 to 4
       call tu_forward(80)
       call tu_right(90)
    next n

Al haar opdrachten beginnen met `tu_`. Zie [Schildpadgrafiek](./turtle.md) voor de volledige lijst.

### De module toolkit

`toolkit.kbs` tekent klassieke elementen van een gebruikersinterface in het grafische venster — drukknoppen, aankruisvakjes, keuzerondjes, schuifbalken, draaivakjes, tabbladen, groepsvakken, tekenvelden en tekstvelden van één regel — elk met een bijpassende functie die je programma vertelt of er met de muis op geklikt werd.

    include "toolkit.kbs"

    clg rgb(192,192,192)
    call tk_button(20, 20, 80, 24, "Klik hier", 0)

Al haar routines beginnen met `tk_`. Zie [GUI-toolkit](./toolkit.md) voor de volledige lijst en een uitgewerkt voorbeeld.

### Programma's geschreven voor 2.3.0

In BASIC-256 2.3.0 hadden de routines van de modules geen voorvoegsel (`clamp`, `hypot`, `randint`) of een van één letter (`t_forward`, `t_right`). Een programma dat voor die versie geschreven is, stopt met een fout bij de eerste oude naam die het aanroept. Om het bij te werken, zet je `ma_` voor de namen uit math en verander je `t_` in `tu_` voor de schildpad. Twee namen uit math zijn meer veranderd dan alleen het voorvoegsel: `remap` heet nu `ma_map`, en `fround` is verdwenen — de ingebouwde functie [Round](./round.md) doet hetzelfde, `round(x, 2)`.

### Zie ook

[Turtle Graphics](./turtle.md), [GUI Toolkit](./toolkit.md), [Include](./include.md), [Function](./function.md), [Subroutine](./subroutine.md), [Call](./call.md), [Global](./global.md), [Program Syntax](./programsyntax.md)

### Beschikbaarheid

BASIC-256 2.0 en later. De meegeleverde modulebibliotheek hoort bij het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256). De voorvoegsels van de modules, de hulproutines en `toolkit.kbs` kwamen erbij in BASIC-256 2.3.1.
