---
title: "Poly"
sidebar_label: "Poly"
---

## Poly (Instrução)

### Formato

**poly** [variável\[](./arrays.md)\]\
**poly** ( [variável\[](./arrays.md)\] )\
**poly** [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**poly** [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)

### Descrição

Desenha um polígono. Os lados do polígono são definidos pelos valores guardados no array, que devem estar guardados como pares x,y, uns a seguir aos outros. O comprimento de um array unidimensional a dividir por 2, ou o número de linhas de um array bidimensional, define o número de pontos.

Os arrays unidimensionais e as listas têm de ter pelo menos seis valores e um número par de valores. Um array bidimensional pode ter 3 ou mais linhas, mas tem de ter duas colunas.

As coordenadas podem ser números inteiros ou frações. São medidas em píxeis, a não ser que tenha sido definida uma [Window](./window.md); nesse caso, usam as unidades definidas por essa janela.

### Exemplo

    # com um array
    clg blue
    color green
    dim tri = {100, 100, 400, 400, 100, 400}
    poly tri[]

    # com uma lista
    clg blue
    color green
    poly {{100, 100}, {400, 400}, {100, 400}}

Os dois programas usam a instrução poly para desenhar o seguinte:\
![poly.png](@site/static/img/wiki/en/poly.png)

### Ver também

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Histórico

|  |  |
|----|----|
| 0.9.4 | O número de pontos no argumento array foi removido da instrução poly |
| 1.99.99.55 | Acrescentado o suporte para listas bidimensionais |
| 1.99.99.72 | Os \[\] passaram a ser obrigatórios ao passar uma variável array |
