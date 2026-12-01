---
title: "Putslice"
sidebar_label: "Putslice"
---

## PutSlice (Instrução)

### Formato

**putslice** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [variável\[](./arrays.md)\]\
**putslice** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [variável\[](./arrays.md)\] )\
**putslice** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**putslice** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )

### Descrição

Põe no ecrã os gráficos guardados no array da fatia (slice), em x,y, que é o canto superior esquerdo de onde a fatia é pintada.

As coordenadas são medidas em píxeis, a não ser que tenha sido definida uma [Window](./window.md); nesse caso, usam as unidades definidas por essa janela, tal como em [Pixel](./pixel.md).

A fatia em si tem sempre uma largura e uma altura em píxeis. Uma janela posiciona o seu canto mas não a torna maior nem mais pequena, por isso **putslice** x, y, [getslice](./getslice.md)(x, y, w, h) repõe cada píxel exatamente onde estava, haja ou não uma janela definida.

### Ver também

[GetSlice](./getslice.md), [Pixel](./pixel.md), [PutSlice](./putslice.md), [Window](./window.md)

### Histórico

|  |  |
|----|----|
| 0.9.6b | Novo nesta versão |
| 1.99.99.65 | Passou de uma string de dados a um array bidimensional. Removida a opção de cor de transparência. |
| 1.99.99.72 | Os \[\] passaram a ser obrigatórios ao passar uma variável array |
| 2.3 | O canto pode ser indicado em unidades de [Window](./window.md) |
