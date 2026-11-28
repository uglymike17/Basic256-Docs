---
title: "Tekstuitvoervenster"
sidebar_label: "Tekstuitvoervenster"
---

## Het tekstuitvoervenster

Het tekstuitvoervenster (in BASIC-256 het Tekst Venster) is het deelvenster waarin [Print](./print.md) schrijft en waarin [Input](./input.md) zijn vragen stelt. Het grootste deel van de geschiedenis van de taal kon een programma er precies twee dingen mee doen: achteraan iets printen, en het leegmaken met [Cls](./cls.md). Versie 2.3 geeft het programma de rest — waar in het venster de tekst terechtkomt, welke kleur hij heeft, in welk lettertype hij staat, en, als het programma erom vraagt, een vast tekenscherm zoals dat van de thuiscomputers uit de jaren tachtig.

Acht nieuwe woorden doen dat allemaal:

| Woord                                 | Soort    | Wat het doet                                      |
|---------------------------------------|----------|---------------------------------------------------|
| [Locate](./locate.md)                 | opdracht | zet de cursor op een kolom en een rij             |
| [TextCol](./textcol.md)               | functie  | de kolom waarin de volgende print schrijft        |
| [TextRow](./textrow.md)               | functie  | de rij waarin de volgende print schrijft          |
| [TextColor](./textcolor.md)           | opdracht | de kleur van de tekens, en van de strook erachter |
| [TextBackground](./textbackground.md) | opdracht | de kleur van het hele venster                     |
| [TextFont](./textfont.md)             | opdracht | de familie, grootte, dikte en het cursief         |
| [TextScreen](./textscreen.md)         | opdracht | maak van het venster een vast tekenscherm         |
| [TextChar](./textchar.md)             | functie  | lees een teken terug van dat scherm               |

### Waar het volgende teken komt

[Locate](./locate.md) verplaatst de tekstcursor, zodat de volgende [Print](./print.md) haar tekens zet waar jij het zegt, in plaats van achter wat er al staat. Kolommen en rijen tel je **vanaf nul**, op dezelfde manier als in het grafische venster: eerst naar rechts, dan naar beneden, met 0, 0 linksboven.

Wat je na een **locate** print, *vervangt* de tekens waar het terechtkomt, in plaats van ze op te schuiven. Zo kan een programma steeds opnieuw op één plek schrijven — een score, een klok, een teller — zonder iets eromheen opnieuw te tekenen:

    for n = 1 to 10
       locate 10, 5
       print "tik " + n + "   ";
       pause 0.2
    next n

Rijen en kolommen die nog niet bestaan, worden opgevuld met spaties, zodat **locate** altijd terechtkomt waar je vroeg, ook in een leeg venster. Een gewone [Print](./print.md) verandert niet: die laat de cursor aan het einde van de tekst, waar er niets te vervangen is.

[TextCol](./textcol.md) en [TextRow](./textrow.md) lezen de positie terug. Zo kan een programma een plek onthouden, ergens anders iets printen en dan terugkomen:

    c = textcol
    r = textrow
    locate 0, 20
    print "een bericht onderaan in het venster";
    locate c, r

Allebei vertellen ze waar het *programma* gaat printen, en niet waar jij misschien met de muis geklikt hebt, dus `locate textcol, textrow` is een opdracht die helemaal niets doet. Eén fijn detail is goed om te weten: elk argument van een [Print](./print.md) wordt uitgerekend voordat er iets in het venster komt, dus **textcol** binnen een [Print](./print.md) geeft de positie zoals ze was *voordat* die print begon, niet terwijl ze over de regel opschuift. Lees het op de regel daarna als je wilt weten waar een regel eindigde.

### Kleur

[TextColor](./textcolor.md) stelt de kleur in waarin [Print](./print.md) schrijft. Met twee kleuren wordt de tweede **achter de tekens** geschilderd — een strook die maar zo breed is als de tekst zelf; met één kleur wordt zo'n strook die eerder ingesteld werd weer gewist. [TextBackground](./textbackground.md) kleurt in plaats daarvan het **hele venster**, ook de rijen waar nog niets op geprint werd, en de tekstcursor volgt de tekstkleur, zodat je hem ook op een donkere achtergrond blijft zien. Met die twee maak je de look van een oude console na:

    textcolor "white", "darkblue"     # een blauwe strook alleen achter de tekens
    textbackground "darkblue"         # het hele venster is blauw

Kleuren geef je precies zoals bij de grafische opdracht [Color](./color.md): een kleurconstante, een gehele ARGB-waarde, de functie [Rgb](./rgb.md), een SVG-kleurnaam in een string, of een string met hexadecimale cijfers die begint met "\#". `textcolor "yellow", "blue"` betekent dus gewoon geel op blauw. Tekst die al op het scherm staat, houdt de kleur waarin hij geschreven werd — deze opdrachten gelden voor wat je daarna print, niet voor wat er al staat.

Elk van de twee opdrachten alleen, helemaal zonder kleur, geeft dat deel van het venster terug aan het thema.

### Wissen

[Cls](./cls.md) wist de tekst en **houdt** de kleuren en het lettertype, zoals een console altijd deed, zodat een programma het scherm zo vaak mag wissen als het wil, zonder opnieuw te zeggen wat het wil. De cursor komt in de hoek linksboven.

Als een programma start, wordt alles — kleuren, lettertype en de vorm van het scherm — weer normaal, zodat een programma het venster nooit kan doorgeven aan het volgende in een toestand waarin je de tekst niet kan zien of de vorm verkeerd is.

### Het lettertype

[TextFont](./textfont.md) gebruikt dezelfde argumenten als de grafische opdracht [Font](./font.md): een familienaam, een grootte in punten, een dikte van 1 tot 100 (Light is ongeveer 25, Normal 50, Bold 75) en een vlag voor cursief. Argumenten die je weglaat, houden hun gewone waarde, en `textfont ""` gaat terug naar het lettertype dat in de Voorkeuren gekozen is.

:::warning
**textfont "monospace" werkt niet op Windows.** De algemene familienamen worden daar niet herkend en je krijgt een *proportioneel* lettertype terug, zodat `iiii` en `MMMM` niet even breed zijn en niets mooi onder elkaar staat. Vraag een echt lettertype bij naam — **"Courier New"** is er op Windows en macOS, en op Linux wordt het vervangen door een lettertype met vaste breedte.
:::

Het lettertype is hier belangrijker dan het lijkt, want in het gewone venster is een kolom één *teken* en geen vaste afstand in het venster. Een kader dat je met [Locate](./locate.md) tekent, of kolommen met getallen die je ermee onder elkaar zet, staan alleen mooi recht in een lettertype met vaste breedte. Het vaste scherm lost dat helemaal op.

### Een echt tekenscherm

[TextScreen](./textscreen.md) maakt van het venster een vast scherm met de grootte die je vraagt, eerst de kolommen en dan de rijen:

    textscreen 40, 25

Op een vast scherm is **een kolom echt een kolom**. De tekens staan in een rooster en niet volgens de breedte van de letters, dus een kader getekend met `+`, `-` en `|` sluit mooi, en kolommen met getallen staan netjes onder elkaar, welk lettertype er ook ingesteld is. Het scherm wordt in het venster gepast en gecentreerd, zodat de letters groeien en krimpen als je het venster groter of kleiner maakt, en een programma zich niet moet afvragen hoe groot het venster is; de vakjes houden de vorm die het lettertype ze geeft, hoe je het venster ook versleept -- met een derde argument, `textscreen 8, 8, true`, worden de vakjes vierkant, en dat wil je voor een spelbord of een tekening uit tekens. [TextFont](./textfont.md) kiest nog altijd de familie, de dikte en het cursief, maar de grootte die je opgeeft wordt genegeerd, want er past maar één grootte.

Print je voorbij de laatste kolom, dan gaat het verder aan het begin van de volgende rij, en print je voorbij de laatste rij, dan schuift het scherm een regel op. Een teken dat alleen het laatste vakje van de laatste rij vult, laat het scherm nog niet opschuiven -- het scherm beweegt pas als het volgende teken komt.

:::warning
**Wat bovenaan wegschuift, is weg.** Een scherm is een scherm en geen boekrol — precies zoals op de computers die dit nabootst — dus je kan niet terugschuiven en er wordt geen geschiedenis bewaard. Een programma dat iets in beeld wil houden, print het best op een plek waar het niet overschreven wordt, of gebruikt het gewone venster.
:::

Al de rest betekent op een vast scherm hetzelfde als in het gewone venster: [Locate](./locate.md), [TextColor](./textcolor.md), [TextBackground](./textbackground.md), [Cls](./cls.md), [Input](./input.md) en [Print](./print.md), en Kopiëren, Plakken en Afdrukken in de werkbalk. Twee dingen zijn goed om te weten als je het scherm zelf gebruikt. **Alt ingedrukt houden tijdens het slepen** selecteert een rechthoek in plaats van een stuk tekst — handig om een kader, of één kolom, uit een tekening te halen. En **Tab komt bij het programma terecht** in plaats van naar het volgende venster te gaan, zodat een programma het kan lezen met [Key](./key.md) en ermee kan springen tussen de velden van een formulier dat het met [Locate](./locate.md) getekend heeft.

[TextChar](./textchar.md) leest één teken terug van het scherm — `textchar(kolom, rij)`, geteld vanaf nul zoals al de rest hier. Het is hetzelfde idee als `SCREEN$` op de ZX Spectrum, of het lezen van het schermgeheugen op een Commodore 64, en zo komt een spel te weten wat er in het vakje staat waar het naartoe wil. Een vakje waar nog niets op geprint werd, bevat een spatie. Je krijgt een lege string terug als er helemaal niets te lezen is: buiten de rand van het scherm, in het gewone scrollende venster, dat geen vakjes heeft, of met `--silent`, dat helemaal geen venster heeft. Het geeft het scherm zoals het *nu* is, dus na het opschuiven krijg je wat er nu in het vakje staat, niet wat er eerst geprint werd.

**textscreen** alleen geeft het venster terug aan het gewone scrollende venster, met alles wat vóór de omschakeling geprint werd er nog in.

### Welke van de twee gebruik je?

Het gewone venster past bij uitvoer die groeit: verslagen, lijsten, antwoorden — alles waar een lezer naar wil terugscrollen. Het vaste scherm past bij alles wat *opgemaakt* is: formulieren, spelborden, dashboards, spelletjes, tabellen met getallen, waar een kolom een kolom moet zijn en het programma liever een vakje overschrijft dan een regel toevoegt.

### Voorbeeld

    textscreen 40, 12
    textbackground rgb(0,40,0)
    textcolor rgb(120,255,120)
    cls

    locate 6, 0
    print "BASIC-256 TERMINAL 40x12";

    locate 2, 2
    print "+----------------------------+";
    for r = 3 to 6
       locate 2, r
       print "|                            |";
    next r
    locate 2, 7
    print "+----------------------------+";

    textcolor rgb(255,255,255), rgb(128,0,0)
    locate 5, 4
    print " kolommen zijn echt kolommen ";

    textcolor rgb(200,200,200)
    locate 2, 9
    print "het vakje op 5,4 bevat [" + textchar(5,4) + "]";
    locate 2, 10
    print "druk op een toets voor het gewone venster";
    while key = 0
    end while

    textscreen

### Zie ook

[Cls](./cls.md), [Color](./color.md), [Font](./font.md), [Input](./input.md), [Key](./key.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### Beschikbaarheid

De opdrachten voor het tekstuitvoervenster horen bij het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256), en kwamen erbij in BASIC-256 2.3.
