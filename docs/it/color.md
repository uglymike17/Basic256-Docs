---
title: "Color"
sidebar_label: "Color"
---

## Color (Istruzione)

### Formato

**color** colore\
**color** ( colore )\
**color** colore_penna, colore_pennello\
**color** ( colore_penna, colore_pennello )

### Descrizione

Imposta il colore di disegno corrente a *nome_colore* oppure a un valore ARGB, dove ((a \* 256 + r) \* 256 + g) \* 256 + b. Se viene indicato un solo colore, la penna e il pennello prendono entrambi quel colore. In BASIC256 ci sono diversi modi per definire un colore:

1.  una delle costanti di colore definite (vedi la tabella qui sotto);
2.  un intero che definisce il colore, dove ((a \* 256 + r) \* 256 + g) \* 256 + b,
    - a - trasparenza, da 0 = trasparente a 255 = opaco
    - r - rosso, da 0 = spento a 255 = al massimo
    - g - verde, da 0 = spento a 255 = al massimo
    - b - blu, da 0 = spento a 255 = al massimo
3.  la funzione [rgb](./rgb.md) con 3 o 4 numeri da 0 a 255, oppure la funzione [hsv](./hsv.md) con una tonalità da 0 a 360 e altri 2 o 3 numeri da 0 a 100,
4.  un nome di colore SVG, come stringa, [come definito dal W3C](https://www.w3.org/TR/SVG11/types.html#ColorKeywords),
5.  oppure una stringa con un “\#” seguito da 6 o 8 cifre esadecimali (“\#ff0000”, “\#a0ffffff”)

Quando si disegnano forme piene ([Chord](./chord.md), [Circle](./circle.md), [Pie](./pie.md), [Poly](./poly.md), [Rect](./rect.md) e [Stamp](./stamp.md)) il bordo della forma viene disegnato con il colore della penna e la forma viene riempita con il colore del pennello. Un pennello di colore CLEAR serve a non riempire una forma chiusa.

Se la penna e il pennello sono entrambi CLEAR, i pixel o le forme disegnati cancellano i pixel della finestra grafica rendendoli trasparenti. È particolarmente utile per creare sprite con il comando Spriteslice.

| Costante di colore (nome) | Valori ARGB | Intero |  |
|----|----|----|----|
| BLACK | 255, 0, 0, 0 | 4278190080 | ![Black](@site/static/img/wiki/color_black.png) |
| WHITE | 255, 255, 255, 255 | 4294967295 | ![White](@site/static/img/wiki/color_white.png) |
| RED | 255, 255, 0, 0 | 4294901760 | ![red](@site/static/img/wiki/color_red.png) |
| DARKRED | 255, 128, 0, 0 | 4286578688 | ![darkred](@site/static/img/wiki/color_darkred.png) |
| GREEN | 255, 0, 255, 0 | 4278255360 | ![green](@site/static/img/wiki/color_green.png) |
| DARKGREEN | 255, 0, 128, 0 | 4278222848 | ![darkgreen](@site/static/img/wiki/color_darkgreen.png) |
| BLUE | 255, 0, 0, 255 | 4278190335 | ![blue](@site/static/img/wiki/color_blue.png) |
| DARKBLUE | 255, 0, 0, 128 | 4278190208 | ![darkblue](@site/static/img/wiki/color_darkblue.png) |
| CYAN | 255, 0, 255, 255 | 4278255615 | ![cyan](@site/static/img/wiki/color_cyan.png) |
| DARKCYAN | 255, 0, 128, 128 | 4278222976 | ![darkcyan](@site/static/img/wiki/color_darkcyan.png) |
| PURPLE | 255, 255, 0, 255 | 4294902015 | ![purple](@site/static/img/wiki/color_purple.png) |
| DARKPURPLE | 255, 128, 0, 128 | 4286578816 | ![darkpurple](@site/static/img/wiki/color_darkpurple.png) |
| YELLOW | 255, 255, 255, 0 | 4294967040 | ![yellow](@site/static/img/wiki/color_yellow.png) |
| DARKYELLOW | 255, 128, 128 ,0 | 4286611456 | ![darkyellow](@site/static/img/wiki/color_darkyellow.png) |
| ORANGE | 255, 255, 102, 0 | 4294927872 | ![orange](@site/static/img/wiki/color_orange.png) |
| DARKORANGE | 255, 176, 61 ,0 | 4289740032 | ![darkorange](@site/static/img/wiki/color_darkorange.png) |
| GREY / GRAY | 255, 164, 164 ,164 | 4288980132 | ![grey](@site/static/img/wiki/color_grey.png) |
| DARKGREY / DARKGRAY | 255, 128, 128 ,128 | 4286611584 | ![darkgrey](@site/static/img/wiki/color_darkgrey.png) |
| CLEAR | 0, 0, 0, 0 | 0 |  |

### Forma obsoleta

Nella versione 0.9.9.26 la forma “**color** *rosso*, *blu*, *verde*” o “**color** ( *rosso*, *blu*, *verde* )” è diventata obsoleta e quando viene incontrata compare un avviso. Va sostituita con “**color** **rgb** ( *rosso*, *blu*, *verde* )”.

### Esempio

    clg
    color rgb(128,128,128)
    rect 0,0,graphwidth, graphheight

    penwidth 5
    color green,red
    circle 100,100,50

    penwidth 1
    color rgb(255,160,160)
    circle 100,100,25

    penwidth 5
    color "firebrick","#fab856"
    rect 150,150,100,100

    color "papayawhip", "clear"
    rect 175,175,100,100

disegna quanto segue:\
![Color](@site/static/img/wiki/color2.png)

### Vedi anche

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Hsv](./hsv.md), [Rgb](./rgb.md)

### Cronologia

|  |  |
|----|----|
| 0.9.5m | Aggiunta la forma “COLOR r,g,b” e la rappresentazione numerica dei nomi dei colori |
| 0.9.9.26 | Aggiunto il colore del pennello; la forma “COLOR r,g,b” diventa obsoleta. |
| 0.9.9.28 | I valori dei colori includono ora l’alfa (trasparenza) e le costanti di colore passano ai nuovi valori ARGB. |
| 0.9.9.45 | I valori diventano numeri positivi secondo la formula documentata. |
| 2.0.99.4 | Possibilità di usare nomi come stringhe e valori esadecimali per i colori. |
