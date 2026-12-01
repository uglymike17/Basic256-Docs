---
title: "Color"
sidebar_label: "Color"
---

## Color (Instrução)

### Formato

**color** cor\
**color** ( cor )\
**color** cor_da_caneta, cor_do_pincel\
**color** ( cor_da_caneta, cor_do_pincel )

### Descrição

Define a cor de desenho atual como *nome_da_cor* ou como um valor ARGB, em que ((a \* 256 + r) \* 256 + g) \* 256 + b. Se for indicada uma só cor, a caneta e o pincel ficam com a mesma cor. Há várias maneiras de definir uma cor no BASIC256:

1.  uma das constantes de cor definidas (veja a tabela abaixo);
2.  um inteiro que define a cor, em que ((a \* 256 + r) \* 256 + g) \* 256 + b,
    - a - transparência, de 0 = transparente a 255 = opaco
    - r - vermelho, de 0 = desligado a 255 = no máximo
    - g - verde, de 0 = desligado a 255 = no máximo
    - b - azul, de 0 = desligado a 255 = no máximo
3.  a função [rgb](./rgb.md), com 3 ou 4 números de 0 a 255, ou a função [hsv](./hsv.md), com uma tonalidade de 0 a 360 e mais 2 ou 3 números de 0 a 100,
4.  um nome de cor SVG, como string, [tal como definido pelo W3C](https://www.w3.org/TR/SVG11/types.html#ColorKeywords),
5.  ou uma string com um “\#” seguido de 6 ou 8 dígitos hexadecimais (“\#ff0000”, “\#a0ffffff”)

Ao desenhar formas cheias ([Chord](./chord.md), [Circle](./circle.md), [Pie](./pie.md), [Poly](./poly.md), [Rect](./rect.md) e [Stamp](./stamp.md)), o contorno da forma é desenhado com a cor da caneta e o interior é preenchido com a cor do pincel. Um pincel com a cor CLEAR serve para não preencher uma forma fechada.

Se a caneta e o pincel estiverem ambos definidos como CLEAR, os píxeis ou as formas desenhados apagam os píxeis da área de gráficos e tornam-nos transparentes. Isto é especialmente útil para criar sprites com o comando Spriteslice.

| Constante de cor (nome) | Valores ARGB | Inteiro |  |
|----|----|----|----|
| BLACK | 255, 0, 0, 0 | 4278190080 | ![Black](@site/static/img/wiki/color_black.png) |
| WHITE | 255, 255, 255, 255 | 4294967295 | ![White](@site/static/img/wiki/color_white.png) |
| RED | 255, 255, 0, 0 | 4294901760 | ![red](@site/static/img/wiki/color_red.png) |
| DARKRED | 255, 128, 0, 0 | 4286578688 | ![darkred](@site/static/img/wiki/color_darkred.png) |
| GREEN | 255, 0, 255, 0 | 4278255360 | ![green](@site/static/img/wiki/color_green.png) |
| DARKGREEN | 255, 0, 128, 0 | 4278222848 | ![darkgreen](@site/static/img/wiki/color_darkgreen.png) |
| BLUE | 255, 0, 0, 255 | 4278190335 | ![blue](@site/static/img/wiki/color_blue.png) |
| DARKBLUE | 255, 0, 0, 128 | 4278190208 | ![darkblue](@site/static/img/wiki/color_darkblue.png) |
| CYAN | 255, 0, 255, 255 | 4278255615 | ![cyan](@site/static/img/wiki/color_cyan.png) |
| DARKCYAN | 255, 0, 128, 128 | 4278222976 | ![darkcyan](@site/static/img/wiki/color_darkcyan.png) |
| PURPLE | 255, 255, 0, 255 | 4294902015 | ![purple](@site/static/img/wiki/color_purple.png) |
| DARKPURPLE | 255, 128, 0, 128 | 4286578816 | ![darkpurple](@site/static/img/wiki/color_darkpurple.png) |
| YELLOW | 255, 255, 255, 0 | 4294967040 | ![yellow](@site/static/img/wiki/color_yellow.png) |
| DARKYELLOW | 255, 128, 128 ,0 | 4286611456 | ![darkyellow](@site/static/img/wiki/color_darkyellow.png) |
| ORANGE | 255, 255, 102, 0 | 4294927872 | ![orange](@site/static/img/wiki/color_orange.png) |
| DARKORANGE | 255, 176, 61 ,0 | 4289740032 | ![darkorange](@site/static/img/wiki/color_darkorange.png) |
| GREY / GRAY | 255, 164, 164 ,164 | 4288980132 | ![grey](@site/static/img/wiki/color_grey.png) |
| DARKGREY / DARKGRAY | 255, 128, 128 ,128 | 4286611584 | ![darkgrey](@site/static/img/wiki/color_darkgrey.png) |
| CLEAR | 0, 0, 0, 0 | 0 |  |

### Forma obsoleta

Na versão 0.9.9.26, a forma “**color** *vermelho*, *azul*, *verde*” ou “**color** ( *vermelho*, *azul*, *verde* )” tornou-se obsoleta e é mostrado um aviso quando é encontrada. Deve ser substituída por “**color** **rgb** ( *vermelho*, *azul*, *verde* )”.

### Exemplo

    clg
    color rgb(128,128,128)
    rect 0,0,graphwidth, graphheight

    penwidth 5
    color green,red
    circle 100,100,50

    penwidth 1
    color rgb(255,160,160)
    circle 100,100,25

    penwidth 5
    color "firebrick","#fab856"
    rect 150,150,100,100

    color "papayawhip", "clear"
    rect 175,175,100,100

Desenha o seguinte:\
![Color](@site/static/img/wiki/color2.png)

### Ver também

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Hsv](./hsv.md), [Rgb](./rgb.md)

### Histórico

|  |  |
|----|----|
| 0.9.5m | Acrescentada a forma “COLOR r,g,b” e a representação numérica dos nomes de cores |
| 0.9.9.26 | Acrescentada a cor do pincel; a forma “COLOR r,g,b” ficou obsoleta. |
| 0.9.9.28 | Os valores das cores passaram a incluir o alfa (transparência) e as constantes de cor passaram aos novos valores ARGB. |
| 0.9.9.45 | Os valores passaram a números positivos segundo a fórmula documentada. |
| 2.0.99.4 | Possibilidade de usar nomes em string e valores hexadecimais para as cores. |
