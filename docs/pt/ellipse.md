---
title: "Ellipse"
sidebar_label: "Ellipse"
---

## Ellipse (Instrução)

### Formato

**ellipse** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md), [altura](./numericexpressions.md)\
**ellipse** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md), [altura](./numericexpressions.md) )

### Descrição

Desenha uma elipse com as cores atuais da caneta e do pincel. A elipse preenche o retângulo de [largura](./numericexpressions.md) x [altura](./numericexpressions.md) píxeis cujo canto superior esquerdo está em [posição_x](./numericexpressions.md),[posição_y](./numericexpressions.md) — o mesmo retângulo delimitador que [Rect](./rect.md) desenharia.

O contorno é desenhado com a cor e a espessura atuais da caneta (veja [PenWidth](./penwidth.md)) e o interior é preenchido com a cor atual do pincel (veja [Color](./color.md)). Use a cor de pincel CLEAR para desenhar uma elipse sem preenchimento.

Quando a [largura](./numericexpressions.md) e a [altura](./numericexpressions.md) são iguais, o resultado é um círculo. Repare que [Circle](./circle.md) é posicionado pelo centro e pelo raio, enquanto **ellipse** é posicionada pelo canto superior esquerdo de um retângulo delimitador.

As coordenadas podem ser números inteiros ou frações. São medidas em píxeis, a não ser que tenha sido definida uma [Window](./window.md); nesse caso, usam as unidades definidas por essa janela.

### Exemplo

    clg

    color red
    ellipse 75,75,150,75

    penwidth 5
    color orange, yellow
    ellipse 120,120,200,100

    penwidth 10
    color blue, clear
    ellipse 200,200,120,60

desenha\
![Ellipse](@site/static/img/wiki/ellipse.png)

### Ver também

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Disponibilidade

Existia no BASIC-256 mas não estava documentado. Descrito aqui a partir do código-fonte do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
