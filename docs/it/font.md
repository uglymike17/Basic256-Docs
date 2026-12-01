---
title: "Font"
sidebar_label: "Font"
---

## Font (Istruzione)

### Formato

font [nome_carattere](./stringexpressions.md), [dimensione_in_punti](./floatexpressions.md), [spessore](./floatexpressions.md)\
font ( [nome_carattere](./stringexpressions.md), [dimensione_in_punti](./floatexpressions.md), [spessore](./floatexpressions.md) )

### Descrizione

Imposta il tipo di carattere usato dal comando text a [nome_carattere](./stringexpressions.md). La dimensione con cui il carattere viene disegnato sullo schermo è indicata in punti (1/72“). Il terzo valore rappresenta lo spessore del tratto (da 1 a 100) usato per disegnare il testo sullo schermo. Spessori tipici: sottile=25, normale=50 e grassetto=75.

|                                                  |
|--------------------------------------------------|
| ![Caratteri comuni di Windows](@site/static/img/wiki/commonwindowsfonts.png) |
| Caratteri comuni di Windows                      |

### Esempio

    color grey
    rect 0,0,graphwidth,graphheight
    color red
    font "Times New Roman",18,50
    text 10,100,"This is Times New Roman"
    color darkgreen
    font "Tahoma",28,100
    text 10,200,"This is BOLD!"

disegna\
![fonttext.png](@site/static/img/wiki/en/fonttext.png)

### Vedi anche

[Font](./font.md), [Text](./text.md), [TextHeight](./textheight.md), [TextWidth](./textwidth.md)

### Nuovo nella versione

0.9.4
