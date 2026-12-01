---
title: "Stamp"
sidebar_label: "Stamp"
---

## Stamp (Instrução)

### Formato

**stamp** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [variável\[](./arrays.md)\]\
**stamp** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [variável\[](./arrays.md)\] )\
**stamp** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**stamp** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [variável\[](./arrays.md)\]\
**stamp** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [variável\[](./arrays.md)\] )\
**stamp** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**stamp** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [expressão_rotação](./floatexpressions.md), [variável\[](./arrays.md)\]\
**stamp** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [expressão_rotação](./floatexpressions.md), [variável\[](./arrays.md)\] )\
**stamp** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [expressão_rotação](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ([posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [expressão_rotação](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [expressão_rotação](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ([posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [expressão_rotação](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )

### Descrição

Desenha um polígono. Os lados do polígono são definidos pelos valores guardados no array, que devem estar guardados como pares x,y, uns a seguir aos outros. O comprimento de um array unidimensional a dividir por 2, ou o número de linhas de um array bidimensional, define o número de pontos.

Os arrays unidimensionais e as listas têm de ter pelo menos seis valores e um número par de valores. Um array bidimensional pode ter 3 ou mais linhas, mas tem de ter duas colunas.

As coordenadas podem ser números inteiros ou frações. São medidas em píxeis, a não ser que tenha sido definida uma [Window](./window.md); nesse caso, usam as unidades definidas por essa janela.

Desenha um polígono com o canto superior esquerdo (a origem) em x, y. Opcionalmente, amplia ou reduz o polígono segundo a escala indicada (1 = tamanho normal). Também pode, opcionalmente, rodar o polígono de um certo ângulo em torno da origem (no sentido dos ponteiros do relógio, em radianos). Os vértices do polígono são definidos pelos valores de um array, que devem estar guardados como pares x,y, uns a seguir aos outros. O comprimento do array a dividir por 2 define o número de pontos. Um polígono carimbado também pode ser indicado com uma lista de pares x,y entre chavetas {}.

### Exemplo

Os dois blocos de código abaixo desenham um par de triângulos verdes na janela de gráficos:

    clg blue
    color green
    tri = {{0, 0}, {200, 200}, {0, 200}}
    # carimbar o triângulo em 100,100 (tamanho normal)
    stamp 100, 100, tri[]
    # carimbar o triângulo em 350,100 (metade do tamanho)
    stamp 350, 100, .5, tri[]

    clg blue
    color green
    # carimbar o triângulo em 100,100 (tamanho normal)
    stamp 100, 100, {{0, 0}, {200, 200}, {0, 200}}
    # carimbar o triângulo em 350,100 (metade do tamanho)
    stamp 350, 100, .5, {0, 0, 200, 200, 0, 200}

Os dois programas desenham:\
![stamp.png](@site/static/img/wiki/en/stamp.png)

### Ver também

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### Histórico

|            |                                               |
|------------|-----------------------------------------------|
| 0.9.4 | Novo nesta versão |
| 1.99.99.55 | Acrescentado o suporte para listas bidimensionais |
| 1.99.99.72 | Os \[\] passaram a ser obrigatórios ao passar uma variável array |
