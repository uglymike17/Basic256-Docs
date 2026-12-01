---
title: "Chord"
sidebar_label: "Chord"
---

## Chord (Instrução)

### Formato

**chord** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md), [altura](./numericexpressions.md), [ângulo_inicial](./numericexpressions.md), [ângulo_amplitude](./numericexpressions.md)\
**chord** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md), [altura](./numericexpressions.md), [ângulo_inicial](./numericexpressions.md), [ângulo_amplitude](./numericexpressions.md) )\
**chord** [posição_x_centro](./numericexpressions.md), [posição_y_centro](./numericexpressions.md), [raio](./numericexpressions.md), [ângulo_inicial](./numericexpressions.md), [ângulo_amplitude](./numericexpressions.md)\
**chord** ( [posição_x_centro](./numericexpressions.md), [posição_y_centro](./numericexpressions.md), [raio](./numericexpressions.md), [ângulo_inicial](./numericexpressions.md), [ângulo_amplitude](./numericexpressions.md) )

### Descrição

Desenha uma área limitada por um arco e pela corda (segmento) do círculo ou da elipse, dentro de um retângulo delimitador (definido por [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md) e [altura](./numericexpressions.md)) ou de um quadrado que delimita um círculo (definido por [posição_x_centro](./numericexpressions.md), [posição_y_centro](./numericexpressions.md) e [raio](./numericexpressions.md)). Os ângulos são medidos em radianos, a partir da posição das 12 horas e no sentido dos ponteiros do relógio.

Como se vê no exemplo abaixo, chord pode desenhar um círculo ou uma elipse preenchidos, se a amplitude angular der a volta completa (2\*pi).

As coordenadas podem ser números inteiros ou frações. São medidas em píxeis, a não ser que tenha sido definida uma [Window](./window.md); nesse caso, usam as unidades definidas por essa janela.

### Exemplo

    # chord_example.kbs
    # 2012-12-29 j.m.reneau
    #
    # exemplo da instrução chord, acrescentada na 0.9.9.25

    clg
    color black
    rect 140,50,20,150
    color blue
    chord 0,0,300,200,radians(-60), radians(120)
    chord 100,175,60,50,radians(90),radians(180)

    color green
    chord 200,200,25,75,0,pi*2

desenha\
![chord_example](@site/static/img/wiki/chord_example.png)

### Ver também

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Histórico

|            |                                         |
|------------|-----------------------------------------|
| 0.9.9.25 | Novo nesta versão |
| 1.99.99.65 | Acrescentado o quadrado delimitador definido pelo círculo |
