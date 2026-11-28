---
title: "Schildpadgrafiek"
sidebar_label: "Schildpadgrafiek"
---

## Schildpadgrafiek (turtle)

`turtle.kbs` is een [module](./modules.md) die bij BASIC-256 hoort. Ze voegt een **schildpad** toe: een denkbeeldige pen die je bestuurt met opdrachten als *ga vooruit* en *draai naar rechts*, in plaats van coördinaten uit te rekenen. Een vierkant tekenen wordt dan vier keer dezelfde opdracht in plaats van vier paar eindpunten.

Je haalt ze in je programma met één regel:

    include "turtle.kbs"

Elke opdracht die ze toevoegt, begint met `tu_`, zodat de woorden van de schildpad nooit botsen met die van de taal, van je programma of van een andere module (zie [waarom elke naam een voorvoegsel heeft](./modules.md#waarom-elke-naam-een-voorvoegsel-heeft)). Omdat het een module is en geen deel van de taal, bestaan deze namen alleen in programma's die het bestand invoegen.

### Afspraken

Hoeken zijn in **graden**, gemeten **met de klok mee vanaf het noorden**, zoals schildpadgrafiek altijd gedaan heeft:

|     |                  |
|-----|------------------|
| 0   | noorden / omhoog |
| 90  | oosten / rechts  |
| 180 | zuiden / omlaag  |
| 270 | westen / links   |

De functies [Sin](./sin.md) en [Cos](./cos.md) van de taal zelf gebruiken radialen, maar de schildpad niet — heb je al een hoek in radialen, zet hem dan om met [Degrees](./degrees.md):

    call tu_right(degrees(a))

De schildpad begint **in het midden van het grafische venster, met de neus naar het noorden en de pen omlaag**. De schildpad zelf wordt niet getekend: hij laat een spoor achter, hij is geen cursor op het scherm.

### De schildpad bewegen

| Opdracht              | Wat ze doet                                                            |
|-----------------------|------------------------------------------------------------------------|
| `call tu_forward(d)`  | ga *d* pixels vooruit in de richting waarin hij kijkt                  |
| `call tu_backward(d)` | ga *d* pixels achteruit, tegen de richting in                          |
| `call tu_goto(x, y)`  | ga naar het punt (*x*, *y*)                                            |
| `call tu_home()`      | ga terug naar het midden van het grafische venster                     |
| `call tu_reset()`     | terug naar het begin: in het midden, neus naar het noorden, pen omlaag |

Elk van deze opdrachten tekent een lijn als de pen omlaag is, en beweegt zonder te tekenen als ze omhoog is — behalve `tu_reset`, die nooit tekent.

`tu_backward` laat de schildpad achteruitgaan; hij draait niet om, dus de richting blijft dezelfde. Ook `tu_goto` brengt de schildpad naar het nieuwe punt zonder hem die kant op te draaien. `tu_home` zet alleen de positie terug en laat de richting en de pen zoals ze zijn; `tu_reset` is degene die alles terugzet.

### Draaien

| Opdracht                | Wat ze doet                                            |
|-------------------------|--------------------------------------------------------|
| `call tu_right(a)`      | draai *a* graden met de klok mee, zonder te bewegen    |
| `call tu_left(a)`       | draai *a* graden tegen de klok in, zonder te bewegen   |
| `call tu_setheading(a)` | kijk naar *a* graden met de klok mee vanaf het noorden |

`tu_right` en `tu_left` zijn relatief — ze draaien de schildpad vanaf de kant waar hij al naartoe kijkt. `tu_setheading` is absoluut en houdt helemaal geen rekening met de vorige richting.

### De pen

| Opdracht            | Wat ze doet                                     |
|---------------------|-------------------------------------------------|
| `call tu_pendown()` | de schildpad laat vanaf nu een spoor achter     |
| `call tu_penup()`   | de schildpad beweegt vanaf nu zonder te tekenen |

Alleen *of* de pen tekent, zit in de module. *Waarmee* hij tekent, regel je met de opdrachten van de taal zelf, en die gelden voor de lijnen van de schildpad net zoals voor al de rest: [Color](./color.md) stelt de kleur van de pen in, [PenWidth](./penwidth.md) de breedte, en [Clg](./clg.md) maakt het tekenblad leeg.

### De schildpad uitlezen

| Functie           | Geeft terug                                    |
|-------------------|------------------------------------------------|
| `tu_x()`          | de x-positie van de schildpad                  |
| `tu_y()`          | de y-positie van de schildpad                  |
| `tu_getheading()` | de richting in graden, van 0 tot net onder 360 |
| `tu_getpen()`     | 1 als de pen omlaag is, 0 als ze omhoog is     |

Hiermee kan een programma rekenen met de positie van de schildpad, schildpadtekeningen mengen met gewone tekeningen met coördinaten, of de schildpad terugzetten waar het hem vond. Zo zet je een cirkel op de plaats waar de schildpad staat:

    circle tu_x(), tu_y(), 5

Ze maken ook vertakte figuren mogelijk: een routine die een tak tekent, kan de positie en de richting onthouden waar ze begon, en die terugzetten voordat de volgende tak begint.

### Hulp

`call tu_help()` print een overzicht van alle opdrachten in het Tekst Venster.

### Korte namen

| Korte naam | Hetzelfde als    |
|------------|------------------|
| `tu_fw(d)` | `tu_forward(d)`  |
| `tu_bw(d)` | `tu_backward(d)` |
| `tu_r(a)`  | `tu_right(a)`    |
| `tu_l(a)`  | `tu_left(a)`     |
| `tu_pd()`  | `tu_pendown()`   |
| `tu_pu()`  | `tu_penup()`     |

Dit zijn gewone doorgeefluiken, dus alles wat geldt voor de lange naam, geldt ook voor de korte. Let wel: je programma kan die namen dan zelf niet meer gebruiken — een programma dat `turtle.kbs` invoegt, kan `tu_r` of `tu_l` niet ook als variabele gebruiken.

### Voorbeeld

Twaalf vierkanten, elk een beetje verder gedraaid dan het vorige:

    include "turtle.kbs"

    clg white
    color blue

    for n = 1 to 12
       for side = 1 to 4
          call tu_forward(140)
          call tu_right(90)
       next side
       call tu_right(30)
    next n

tekent\
![Schildpadgrafiek](@site/static/img/wiki/turtle.png)

De binnenste lus tekent een vierkant — vooruit en draaien, vier keer, waarbij de draai 360 / 4 is. De buitenste lus draait 30 graden tussen twee vierkanten, en dat is 360 / 12. Nergens in het programma wordt een coördinaat uitgerekend.

Een langere rondleiding door de module, met onder meer een recursieve boom, vind je in `Examples/Turtle/turtle_demo.kbs`.

### Wanneer de schildpad geplaatst wordt

De schildpad wordt geplaatst bij de **eerste `tu_`-opdracht die het programma geeft**, niet als het bestand ingevoegd wordt. Dat is belangrijk omdat het beginpunt het midden van het grafische venster is, en [GraphSize](./graphsize.md) meestal na de include komt. Doordat de schildpad pas bij het eerste gebruik geplaatst wordt, mogen die twee in elke volgorde staan, en begint de schildpad toch in het midden van het tekenblad waarop je echt tekent.

Verander je de grootte van het grafische venster *nadat* de schildpad al bewogen heeft, roep dan `tu_reset()` aan om hem opnieuw in het midden van de nieuwe grootte te zetten.

### Opmerkingen

De y op het scherm wordt in BASIC-256 **naar beneden** groter, zoals bij [Line](./line.md) en elke andere grafische opdracht, dus het noorden is de richting waarin y kleiner wordt. De module houdt daar rekening mee; programma's die de schildpad gebruiken, hoeven dat niet.

De toestand van de schildpad zit in variabelen met de namen `tu_state_x`, `tu_state_y`, `tu_state_h`, `tu_state_pen` en `tu_state_ready`. Ze zijn [Global](./global.md), dus gebruik die vijf namen niet in een programma dat de module invoegt, en verander ze alleen met de opdrachten hierboven.

### Zie ook

[Modules](./modules.md), [Include](./include.md), [Call](./call.md), [Subroutine](./subroutine.md), [Color](./color.md), [PenWidth](./penwidth.md), [Clg](./clg.md), [GraphSize](./graphsize.md), [Line](./line.md), [Degrees](./degrees.md)

### Beschikbaarheid

De meegeleverde modulebibliotheek hoort bij het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256). `turtle.kbs` werd toegevoegd in BASIC-256 2.2. In 2.3.1 werden de opdrachten hernoemd van `t_` naar `tu_` en kwam `tu_help` erbij; programma's die voor een oudere versie geschreven zijn, hebben de nieuwe namen nodig.
