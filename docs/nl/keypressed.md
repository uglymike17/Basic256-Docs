---
title: "KeyPressed"
sidebar_label: "KeyPressed"
---

## KeyPressed (Functie)

### Formaat

**keypressed** ( [uitdrukking](./expressions.md) )

geeft [booleaanse_uitdrukking](./booleanexpressions.md) of [gehele_uitdrukking](./integerexpressions.md) terug

### Beschrijving

De functie KeyPressed geeft waar of onwaar terug, naargelang er op dit moment een toets ingedrukt is, of geeft het aantal toetsen terug dat nu ingedrukt is. Anders dan de functie [sleutel](./key.md), die de toetsenbordbuffer leegmaakt, doet KeyPressed dat niet. Zo kan je spelletjes en andere programma's maken die veel sneller op het toetsenbord reageren.

Bij de functie [sleutel](./key.md) vind je een lijst met de meest gebruikte toetscodes, of kijk [hier](https://doc.qt.io/qt-6/qt.html#Key-enum) voor de volledige lijst.

### Voorbeeld

    ar_down=16777237
    ar_up=16777235
    ar_left=16777234
    ar_right=16777236

    fastgraphics
    x = 150
    y = 150
    color blue

    print "gebruik de pijltjes om de bal te bewegen, spatie om te stoppen"

    while not keypressed(32)
       if keypressed(ar_down) then y = y + 1
       if keypressed(ar_up) then y = y - 1
       if keypressed(ar_right) then x = x + 1
       if keypressed(ar_left) then x = x - 1
       # houd x en y binnen 0-300
       x = (x + 300) % 300
       y = (y + 300) % 300
       # teken de bal
       clg
       circle x,y,10
       refresh
    end while

### Zie ook

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### Geschiedenis

|            |                      |
|------------|----------------------|
| 1.99.99.26 | Nieuw in deze versie |
