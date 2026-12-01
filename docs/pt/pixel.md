---
title: "Pixel"
sidebar_label: "Pixel"
---

## Pixel (Função)

### Formato

**pixel** ([posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md) )

devolve *expressão_rgb*

### Descrição

Devolve a cor do píxel na coordenada [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), como o mesmo tipo de número que [Rgb](./rgb.md) produz, com o alfa incluído. Um píxel em que nada foi desenhado desde o último [Clg](./clg.md), ou que foi desenhado com a cor CLEAR, é transparente e devolve 0. O branco devolve -1.

**pixel** lê a área de gráficos, ou a imagem em que [SetGraph](./setgraph.md) está a desenhar. Só vê o que foi desenhado: os sprites flutuam por cima do desenho e ficam de fora (use [GetSlice](./getslice.md) para os ler também). Uma cor meio transparente desenhada por cima de outra coisa é lida como a cor que resulta. Um ponto fora da área de gráficos dá um número sem significado (12345), por isso mantenha as coordenadas lá dentro.

As coordenadas podem ser números inteiros ou frações. São medidas em píxeis, a não ser que tenha sido definida uma [Window](./window.md); nesse caso, usam as unidades definidas por essa janela e é lido o píxel mais próximo.

### Programa de exemplo

O programa de exemplo seguinte mostra como usar o “e” binário e a divisão inteira para extrair os valores de vermelho, verde e azul do número devolvido por pixel.

    color red
    rect 0,0,100,100

    color rgb(100,50,150)
    rect 100,100,100,100

    color white
    rect 200,200,100,100

    while true
        c = pixel(mousex, mousey)
        r = (c & 0xff0000) \ 0x10000
        g = (c & 0xff00) \ 0x100
        b = (c & 0xff)
        print r,g,b
        pause .5
    end while

### Ver também

[GetSlice](./getslice.md), [ImagePixel](./imagepixel.md), [Pixel](./pixel.md), [Rgb](./rgb.md), [SetGraph](./setgraph.md), [Window](./window.md)

### Histórico

|         |                |
|---------|----------------|
| 0.9.5m | Novo nesta versão |
| 2.0.0.4 | Acrescentado um exemplo |
