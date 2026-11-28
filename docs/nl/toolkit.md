---
title: "GUI-toolkit"
sidebar_label: "GUI-toolkit"
---

## GUI-toolkit

`toolkit.kbs` is een [module](./modules.md) die bij BASIC-256 hoort. Ze tekent klassieke elementen van een gebruikersinterface — drukknoppen, aankruisvakjes, keuzerondjes, schuifbalken, draaivakjes, tabbladen, groepsvakken, tekenvelden en tekstvelden van één regel — in het grafische venster, zodat een programma een vertrouwd bedieningspaneel kan aanbieden in plaats van de gebruiker getallen te laten typen met [Input](./input.md).

Je haalt ze in je programma met één regel:

    include "toolkit.kbs"

Elke routine die ze toevoegt, begint met `tk_`, zodat de woorden van de toolkit nooit botsen met die van de taal, van je programma of van een andere module (zie [waarom elke naam een voorvoegsel heeft](./modules.md#waarom-elke-naam-een-voorvoegsel-heeft)). Omdat het een module is en geen deel van de taal, bestaan deze namen alleen in programma's die het bestand invoegen. `call tk_help()` print een overzicht van alle routines in het Tekst Venster.

### Hoe het werkt: tekenen, dan testen waar geklikt werd

De toolkit **onthoudt niets**. Ze heeft geen globale variabelen en geen lijst met de elementen op het scherm: elke routine tekent één element op de plaats die je opgeeft, in de toestand die je opgeeft, en is dan klaar. Je programma bewaart de waarden — of een vakje aangekruist is, waar een schuifbalk staat, wat er in een tekstveld staat — in zijn eigen variabelen, en tekent een element opnieuw als zijn waarde verandert.

Bijna elk element bestaat dus uit een paar:

- een **tekensubroutine**, die je met `call` aanroept en die het element tekent: `tk_button`, `tk_checkbox`, `tk_slider`, …
- een **testfunctie**, die dezelfde positie en een muispunt krijgt, en zegt of dat punt op het element ligt: `tk_buttonhit`, `tk_checkhit`, `tk_sliderhit`, …

Een toolkitprogramma is dan een lus die met [ClickB](./clickb.md) op een klik wacht, elk element om de beurt vraagt of de klik ([ClickX](./clickx.md), [ClickY](./clicky.md)) erop terechtkwam, de bijpassende variabele aanpast en dat ene element opnieuw tekent. Omdat de testfunctie dezelfde argumenten krijgt als de tekenroutine, bewaar je de positie van elk element best in variabelen in plaats van de getallen te herhalen.

### De elementen in één oogopslag

| Tekenen                                               | Testen                                               | Element                                                 |
|-------------------------------------------------------|------------------------------------------------------|---------------------------------------------------------|
| `tk_button(x, y, w, h, caption$, state)`              | `tk_buttonhit(x, y, w, h, px, py)`                   | drukknop                                                |
| `tk_checkbox(x, y, caption$, state)`                  | `tk_checkhit(x, y, caption$, px, py)`                | aankruisvakje met tekst                                 |
| `tk_radio(x, y, caption$, state)`                     | `tk_radiohit(x, y, caption$, px, py)`                | keuzerondje met tekst                                   |
| `tk_slider(x, y, len, orient, value, maxval, bg)`     | `tk_sliderhit(x, y, len, orient, px, py)`            | schuifbalk                                              |
| `tk_spinner(x, y, w, h, caption$, state)`             | `tk_spinhit(x, y, w, h, px, py)`                     | draaivak met pijltjes omhoog en omlaag                  |
| `tk_drawtabs(x, y, w, h, captions$, active, pageh)`   | `tk_tabhit(x, y, w, h, captions$, px, py)`           | rij tabbladen met pagina                                |
| `tk_textfield(x, y, w, h, text$, caret, state)`       | `tk_texthit(x, y, w, h, px, py)`                     | tekstveld van één regel                                 |
| `tk_drawing(x, y, w, h, nx, ny, gapx, gapy, fillcol)` | `tk_drawhit(x, y, w, h, nx, ny, gapx, gapy, px, py)` | verzonken veld (of rooster van velden) om in te tekenen |
| `tk_grouper(x, y, w, h, caption$)`                    | —                                                    | groepsvak of scheidingslijn                             |

Alle tekenroutines zijn subroutines, die je met `call` aanroept; de testfuncties zijn functies. Elke routine roept zelf [Refresh](./refresh.md) aan, dus de toolkit werkt met [FastGraphics](./fastgraphics.md) aan — de gewone keuze, want dan flikkert het scherm niet terwijl de elementen opnieuw getekend worden.

### Knoppen

`call tk_button(x, y, w, h, caption$, state)` tekent een drukknop met zijn hoek linksboven op (*x*, *y*). Het opschrift staat in het midden, in het grootste lettertype tot 12 punten dat past.

| state | Knop                                                  |
|-------|-------------------------------------------------------|
| 0     | omhoog (normaal)                                      |
| 1     | ingedrukt (vastgehouden)                              |
| 2     | klikanimatie: ingedrukt, een korte pauze, weer omhoog |
| 3     | uitgeschakeld: omhoog, met een grijs reliëfopschrift  |

State 2 gebruik je als er op een knop geklikt werd — zo krijgt de gebruiker in één aanroep te zien dat de knop ingedrukt en weer losgelaten werd. `tk_buttonhit(x, y, w, h, px, py)` is waar als (*px*, *py*) op de knop ligt.

### Aankruisvakjes en keuzerondjes

`call tk_checkbox(x, y, caption$, state)` tekent een vakje van 13 × 13 op (*x*, *y*) met de tekst rechts ervan; `call tk_radio(x, y, caption$, state)` tekent op dezelfde manier een rondje van 12 × 12. Allebei gebruiken ze dezelfde toestanden:

| state | Aankruisvakje                   | Keuzerondje                 |
|-------|---------------------------------|-----------------------------|
| 0     | niet aangekruist                | niet gekozen                |
| 1     | aangekruist                     | gekozen                     |
| 2     | uitgeschakeld, niet aangekruist | uitgeschakeld, niet gekozen |
| 3     | uitgeschakeld, aangekruist      | uitgeschakeld, gekozen      |

`tk_checkhit` en `tk_radiohit` zijn waar als het punt op het vakje **of op de tekst ervan** ligt, zoals in de meeste programma's, zodat de gebruiker niet precies op het kleine vierkantje hoeft te mikken.

De toolkit groepeert keuzerondjes niet voor je: een groep keuzerondjes is een lus in je programma. Bewaar de opschriften in een tabel en de index van het gekozen rondje in een variabele; komt een klik op een ander rondje terecht, teken dan het oude opnieuw met state 0 en het nieuwe met state 1. Het [voorbeeld](#voorbeeld) hieronder doet precies dat.

### Schuifbalken

`call tk_slider(x, y, len, orient, value, maxval, bg)` tekent een verzonken spoor met een verhoogde knop op de plaats van *value*.

| Argument | Betekenis                                                                                                                 |
|----------|---------------------------------------------------------------------------------------------------------------------------|
| *x*, *y* | begin van het spoor, op zijn middellijn — het linkse einde van een horizontale schuifbalk, de bovenkant van een verticale |
| *len*    | lengte van het spoor in pixels                                                                                            |
| *orient* | 1 = horizontaal (0 links), 0 = verticaal (0 boven)                                                                        |
| *value*  | huidige waarde, van 0 tot *maxval* (waarden daarbuiten worden op de grens gezet)                                          |
| *maxval* | grootste waarde; met *len* = *maxval* + 1 krijg je één pixel per stap                                                     |
| *bg*     | achtergrondkleur, gebruikt om de oude knop uit te wissen                                                                  |

De schuifbalk beslaat 21 pixels dwars op het spoor en *len* + 10 in de lengte. `tk_sliderhit(x, y, len, orient, px, py)` is waar overal in dat gebied, en `tk_sliderval(x, y, len, orient, maxval, px, py)` maakt van een muispositie een waarde. Voor een schuifbalk die de muis volgt terwijl je sleept, test je [MouseB](./mouseb.md), [MouseX](./mousex.md) en [MouseY](./mousey.md) in plaats van de klikfuncties.

### Draaivakken

`call tk_spinner(x, y, w, h, caption$, state)` tekent een verzonken veld met een knop met een pijltje omhoog en een met een pijltje omlaag aan de rechterkant. Het veld toont *caption$*, dat je zelf opmaakt, zodat dezelfde routine dient voor getallen, maanden, namen of wat je ook doorloopt.

| state | Draaivak              |
|-------|-----------------------|
| 0     | normaal               |
| 1     | knop omhoog ingedrukt |
| 2     | knop omlaag ingedrukt |
| 3     | uitgeschakeld         |

`tk_spinhit(x, y, w, h, px, py)` geeft 1 terug op de knop omhoog, -1 op de knop omlaag en 0 overal anders — de richting van de stap zelf, dus `value = value + tk_spinhit(x, y, w, h, clickx, clicky)` is al het rekenwerk dat je nodig hebt.

### Tabbladen

`call tk_drawtabs(x, y, w, h, captions$, active, pageh)` tekent een rij tabbladen, *w* breed en *h* hoog, op (*x*, *y*). De opschriften geef je in één string, gescheiden door `|`, bijvoorbeeld `"Algemeen|Kleuren|Geavanceerd"`, en de tabbladen delen de breedte gelijk. *active* is de index van het gekozen tabblad, geteld vanaf 0. Is *pageh* groter dan 0, dan wordt onder de tabbladen een verhoogde pagina van *pageh* hoog getekend, die ook wist wat de vorige pagina toonde; met 0 wordt alleen de rij tabbladen getekend.

`tk_tabhit(x, y, w, h, captions$, px, py)` geeft de index terug van het tabblad onder het punt, of -1. Bij een nieuw tabblad teken je opnieuw met de nieuwe *active*, en teken je dan de inhoud van die pagina.

### Tekstvelden

`call tk_textfield(x, y, w, h, text$, caret, state)` tekent een tekstveld van één regel dat *text$* toont. *caret* is de positie van de tekstcursor als index van een teken, van 0 (vóór het eerste teken) tot de lengte van de tekst.

| state | Tekstveld                                                                  |
|-------|----------------------------------------------------------------------------|
| 0     | geen focus, geen cursor                                                    |
| 1     | focus, cursor zichtbaar                                                    |
| 2     | focus, cursor verborgen — wissel 1 en 2 af om de cursor te laten knipperen |
| 3     | uitgeschakeld                                                              |

Tekst die breder is dan het veld, schuift op zodat de cursor zichtbaar blijft. Het bewerken gebeurt met vier functies, die je programma voedt met de muis en met de toetscodes van [Key](./key.md):

| Functie                                        | Geeft terug                                                                                          |
|------------------------------------------------|------------------------------------------------------------------------------------------------------|
| `tk_texthit(x, y, w, h, px, py)`               | waar als het punt in het veld ligt — geef het dan de focus                                           |
| `tk_textcaretat(x, y, w, h, text$, caret, px)` | de cursorpositie die het dichtst bij de muispositie *px* ligt, om de cursor met een klik te plaatsen |
| `tk_textedit$(text$, caret, k)`                | de tekst nadat toetscode *k* toegepast is                                                            |
| `tk_textcaret(text$, caret, k)`                | de cursorpositie nadat toetscode *k* toegepast is                                                    |

Ze verwerken tekens die je kan printen (met Shift krijg je hoofdletters), Backspace, Delete, Links, Rechts, Home en End. Roep `tk_textcaret` aan **voordat** je het resultaat van `tk_textedit$` bewaart: allebei moeten ze de tekst zien zoals hij was vóór de toets.

### Tekenvelden en groepsvakken

`call tk_drawing(x, y, w, h, nx, ny, gapx, gapy, fillcol)` tekent een verzonken gebied, gevuld met *fillcol*, waarin je programma kan tekenen — een tekenblad, een voorbeeld, een spelbord. (*x*, *y*) en *w* × *h* zijn de **binnenkant**, het deel waarin je tekent; de verzonken rand van 2 pixels komt erbuiten. Met *nx* en *ny* groter dan 1 tekent het een rooster van zulke velden, *gapx* en *gapy* pixels uit elkaar, en `tk_drawhit` geeft de index (rij × *nx* + kolom, geteld vanaf 0) van het veld onder een punt terug, of -1. Roep je het opnieuw aan, dan wordt het veld gewist.

`call tk_grouper(x, y, w, h, caption$)` tekent een gegraveerd kader met een opschrift op de bovenrand, om elementen die bij elkaar horen te groeperen. Met *h* = 0 tekent het in plaats daarvan een horizontale scheidingslijn van *w* lang, en met *w* = 0 een verticale. Geef `""` mee voor geen opschrift. Een groepsvak is alleen versiering en heeft geen testfunctie.

### Voorbeeld

Een klein bedieningspaneel: een aankruisvakje, een schuifbalk, een groep van drie keuzerondjes en een knop, die samen één cirkel in een tekenveld besturen.

    include "toolkit.kbs"

    graphsize 500, 500
    fastgraphics
    face = rgb(192,192,192)
    clg face

    # het programma bewaart elke waarde -- de toolkit tekent en test alleen
    csize = 80
    filled = 1
    colours$ = {"Red", "Green", "Blue"}
    picked = 2

    call tk_grouper(20, 20, 300, 130, "Circle")
    call tk_checkbox(40, 45, "Filled", filled)
    font "Tahoma", 9, 50
    color black
    text 40, 85, "Size"
    call tk_slider(80, 92, 201, 1, csize, 200, face)
    call tk_grouper(340, 20, 140, 130, "Colour")
    for i = 0 to 2
       call tk_radio(360, 45 + i * 30, colours$[i], i = picked)
    next i
    call tk_button(380, 440, 100, 30, "Reset", 0)
    gosub picture

    while true
       if clickb then
          px = clickx : py = clicky
          clickclear
          if tk_checkhit(40, 45, "Filled", px, py) then
             filled = 1 - filled
             call tk_checkbox(40, 45, "Filled", filled)
             gosub picture
          end if
          for i = 0 to 2
             if tk_radiohit(360, 45 + i * 30, colours$[i], px, py) then
                call tk_radio(360, 45 + picked * 30, colours$[picked], 0)
                picked = i
                call tk_radio(360, 45 + picked * 30, colours$[picked], 1)
                gosub picture
             end if
          next i
          if tk_buttonhit(380, 440, 100, 30, px, py) then
             call tk_button(380, 440, 100, 30, "Reset", 2)
             csize = 80
             call tk_slider(80, 92, 201, 1, csize, 200, face)
             gosub picture
          end if
       end if
       if mouseb then
          if tk_sliderhit(80, 92, 201, 1, mousex, mousey) then
             csize = tk_sliderval(80, 92, 201, 1, 200, mousex, mousey)
             call tk_slider(80, 92, 201, 1, csize, 200, face)
             gosub picture
          end if
       end if
       pause 0.02
    end while

    picture:
       call tk_drawing(22, 172, 456, 254, 1, 1, 0, 0, white)
       c = rgb(255 * (picked = 0), 160 * (picked = 1), 255 * (picked = 2))
       if filled then color c else color c, clear
       penwidth 3
       circle 250, 299, 10 + csize / 2
       penwidth 1
       refresh
    return

tekent\
![GUI-toolkit](@site/static/img/wiki/toolkit.png)

Alles wat het paneel toont, zit in vier variabelen — `csize`, `filled`, `picked` en de vaste opschriften — en de lus moet alleen een ervan veranderen als een klik op het bijpassende element terechtkomt, en dan dat element en de tekening opnieuw tekenen. `i = picked` geeft 1 mee voor het gekozen keuzerondje en 0 voor de andere, want een vergelijking is zelf een getal. Klikken worden gelezen met [ClickB](./clickb.md) en gewist met [ClickClear](./clickclear.md), terwijl de schuifbalk [MouseB](./mouseb.md) gebruikt, zodat hij de muis volgt zolang de knop ingedrukt is.

De map `Examples/GUI-Demo` heeft een klein programma voor elk element, waaronder een tekstveld met een knipperende cursor en een pagina met tabbladen, en `Examples/Demo/tk_gui_demo.kbs` zet ze allemaal samen in één venster met tabbladen. Je vindt ze ook allebei in de lijst File/Open Example van de browserversie.

### Opmerkingen

De toolkit stelt de huidige [Color](./color.md) en [Font](./font.md) in terwijl ze tekent — en ook `tk_checkhit`, `tk_radiohit` en `tk_textcaretat` stellen het lettertype in, omdat ze tekst opmeten. Stel je eigen kleur en lettertype opnieuw in voordat je na een toolkitaanroep zelf iets tekent, zoals het voorbeeld doet voor zijn label "Size" en zijn cirkel.

De elementen worden getekend in het lichtgrijs van klassieke programma's, `rgb(192,192,192)`; wis het venster met [Clg](./clg.md) in die kleur, zodat ze op een passende achtergrond staan. De opschriften gebruiken het lettertype Tahoma.

`tk_outline(x1, y1, x2, y2)` is een hulproutine die `tk_grouper` gebruikt en die een rechthoek zonder vulling van één pixel tekent tussen twee hoeken; een programma mag ze ook gebruiken.

### Zie ook

[Modules](./modules.md), [Include](./include.md), [Call](./call.md), [ClickB](./clickb.md), [ClickClear](./clickclear.md), [ClickX](./clickx.md), [ClickY](./clicky.md), [MouseB](./mouseb.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [Key](./key.md), [FastGraphics](./fastgraphics.md), [Refresh](./refresh.md), [Color](./color.md), [Font](./font.md)

### Beschikbaarheid

De meegeleverde modulebibliotheek hoort bij het [BASIC-256 v2.1-vervolgproject](https://github.com/uglymike17/basic256). `toolkit.kbs` werd toegevoegd in BASIC-256 2.3.1.
