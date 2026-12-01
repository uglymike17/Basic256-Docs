---
title: "Circle"
sidebar_label: "Circle"
---

## Circle (Instrução)

### Formato

**circle** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_raio](./numericexpressions.md)\
**circle** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_raio](./numericexpressions.md) )

### Descrição

Desenha um círculo com centro em x,y e raio r, com as cores atuais da caneta e do pincel.

As coordenadas podem ser números inteiros ou frações. São medidas em píxeis, a não ser que tenha sido definida uma [Window](./window.md); nesse caso, usam as unidades definidas por essa janela.

### Exemplo

    clg

    color red
    circle 125,125,80

    penwidth 5
    color orange, yellow
    circle 250,250,125

    penwidth 10
    color blue, clear
    circle 375,375,80

desenha\
![Circle](@site/static/img/wiki/circle.png)

### Ver também

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)
