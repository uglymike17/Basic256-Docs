---
title: "Pie"
sidebar_label: "Pie"
---

## Pie (Instrução)

### Formato

**pie** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md), [altura](./numericexpressions.md), [ângulo_inicial](./numericexpressions.md), [ângulo_amplitude](./numericexpressions.md)\
**pie** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md), [altura](./numericexpressions.md), [ângulo_inicial](./numericexpressions.md), [ângulo_amplitude](./numericexpressions.md) )\
**pie** [posição_x_centro](./numericexpressions.md), [posição_y_centro](./numericexpressions.md), [raio](./numericexpressions.md), [ângulo_inicial](./numericexpressions.md), [ângulo_amplitude](./numericexpressions.md)\
**pie** ( [posição_x_centro](./numericexpressions.md), [posição_y_centro](./numericexpressions.md), [raio](./numericexpressions.md), [ângulo_inicial](./numericexpressions.md), [ângulo_amplitude](./numericexpressions.md) )

### Descrição

Desenha uma fatia em forma de tarte dentro de um retângulo delimitador (definido por [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md) e [altura](./numericexpressions.md)) ou de um quadrado que delimita um círculo (definido por [posição_x_centro](./numericexpressions.md), [posição_y_centro](./numericexpressions.md) e [raio](./numericexpressions.md)). Os ângulos são medidos em radianos, a partir da posição das 12 horas e no sentido dos ponteiros do relógio.

As coordenadas podem ser números inteiros ou frações. São medidas em píxeis, a não ser que tenha sido definida uma [Window](./window.md); nesse caso, usam as unidades definidas por essa janela.

### Exemplo

    # pie_chart.kbs
    # 2012-12-29 j.m.reneau
    #
    # exemplo da instrução pie, acrescentada na 0.9.9.25

    dim data(5)
    data = {1,3,5,7,10}
    dim colors(5)
    colors = {red,blue,green,yellow,cyan}
    total = 0
    for n = 0 to data[?]-1
       total += data[n]
    next n

    clg
    font "Arial", 20,100
    startangle = 0
    for n = 0 to data[?]-1
       # calcular a largura da fatia em radianos
       slicesize = 2*pi*data[n]/total
       color colors[n]
       pie 50,50,200,200,startangle,slicesize
       # escrever o número do valor fora da tarte
       text 140+sin(startangle+slicesize*.5)*120, 140-cos(startangle+slicesize*.5)*120, data[n]
       startangle += slicesize
    next n

desenha\
![Pie_Chart](@site/static/img/wiki/pie_chart.png)

### Ver também

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Histórico

|            |                                         |
|------------|-----------------------------------------|
| 0.9.9.25 | Novo nesta versão |
| 1.99.99.65 | Acrescentado o quadrado delimitador definido pelo círculo |
