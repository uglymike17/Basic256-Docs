---
title: "Arc"
sidebar_label: "Arc"
---

## Arc (Instrução)

### Formato

**arc** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md), [altura](./numericexpressions.md), [ângulo_inicial](./numericexpressions.md), [ângulo_amplitude](./numericexpressions.md)\
**arc** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md), [altura](./numericexpressions.md), [ângulo_inicial](./numericexpressions.md), [ângulo_amplitude](./numericexpressions.md) )\
**arc** [posição_x_centro](./numericexpressions.md), [posição_y_centro](./numericexpressions.md), [raio](./numericexpressions.md), [ângulo_inicial](./numericexpressions.md), [ângulo_amplitude](./numericexpressions.md)\
**arc** ( [posição_x_centro](./numericexpressions.md), [posição_y_centro](./numericexpressions.md), [raio](./numericexpressions.md), [ângulo_inicial](./numericexpressions.md), [ângulo_amplitude](./numericexpressions.md) )

### Descrição

Desenha um arco (parte de um círculo ou de uma elipse) dentro de um retângulo delimitador (definido por [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md) e [altura](./numericexpressions.md)) ou de um quadrado que delimita um círculo (definido por [posição_x_centro](./numericexpressions.md), [posição_y_centro](./numericexpressions.md) e [raio](./numericexpressions.md)). Os ângulos são medidos em radianos, a partir da posição das 12 horas e no sentido dos ponteiros do relógio.

Arc também pode desenhar um círculo ou uma elipse sem preenchimento, se a amplitude angular der a volta completa (2\*pi).

As coordenadas podem ser números inteiros ou frações. São medidas em píxeis, a não ser que tenha sido definida uma [Window](./window.md); nesse caso, usam as unidades definidas por essa janela.

### Exemplo

    # arc_example.kbs
    # 2012-12-29 j.m.reneau
    #
    # exemplo da instrução arc, acrescentada na 0.9.9.25

    clg
    color black
    for t = 1 to 100 step 3
       arc 150-t,150-t,t*2,t*2,0,pi*2*t/100
    next t

desenha\
![arc_example](@site/static/img/wiki/arc_example.png)

### Ver também

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Histórico

|            |                                         |
|------------|-----------------------------------------|
| 0.9.9.25 | Novo nesta versão |
| 1.99.99.65 | Acrescentado o quadrado delimitador definido pelo círculo |
