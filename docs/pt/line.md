---
title: "Line"
sidebar_label: "Line"
---

## Line (Instrução)

### Formato

**line** [posição_x1](./integerexpressions.md), [posição_y1](./integerexpressions.md), [posição_x2](./integerexpressions.md), [posição_y2](./integerexpressions.md)\
**line** ( [posição_x1](./integerexpressions.md), [posição_y1](./integerexpressions.md), [posição_x2](./integerexpressions.md), [posição_y2](./integerexpressions.md) )

### Descrição

Desenha uma linha do ponto ([posição_x1](./integerexpressions.md), [posição_y1](./integerexpressions.md)) até ao ponto ([posição_x2](./integerexpressions.md), [posição_y2](./integerexpressions.md)) com a [cor](./color.md) atual da caneta. A espessura da linha pode ser ajustada com a instrução [PenWidth](./penwidth.md).

As coordenadas podem ser números inteiros ou frações. São medidas em píxeis, a não ser que tenha sido definida uma [Window](./window.md); nesse caso, usam as unidades definidas por essa janela.

### Exemplo

    clg

    color black

    line 50,50,200,200

    penwidth 5
    line 100,200,200,200

    penwidth 10
    line 100,200,50,50

desenha\
![Line](@site/static/img/wiki/line.png)

### Ver também

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Histórico

|     |     |
|-----|-----|
|     |     |
