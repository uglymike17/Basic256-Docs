---
title: "Rect"
sidebar_label: "Rect"
---

## Rect (Instrução)

### Formato

**rect** [posição_x](./numericexpressions.md),[posição_y](./numericexpressions.md),[largura](./numericexpressions.md),[altura](./numericexpressions.md)\
**rect** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md), [altura](./numericexpressions.md) )

### Descrição

Desenha um retângulo de [largura](./numericexpressions.md) x [altura](./numericexpressions.md) píxeis com as cores atuais da caneta e do pincel. O canto superior esquerdo fica em [posição_x](./numericexpressions.md),[posição_y](./numericexpressions.md).

As coordenadas podem ser números inteiros ou frações. São medidas em píxeis, a não ser que tenha sido definida uma [Window](./window.md); nesse caso, usam as unidades definidas por essa janela.

### Exemplo

    clg

    color red
    rect 50,50,150,150

    penwidth 10
    color blue, yellow
    rect 100,100,150,150

    color green, clear
    rect 10,130,280,40

desenha\
![rect.png](@site/static/img/wiki/rect.png)

### Ver também

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Histórico

|     |     |
|-----|-----|
|     |     |
