---
title: "Spritepoly"
sidebar_label: "Spritepoly"
---

## Spritepoly (Instrução)

### Formato

**spritepoly** *número_do_sprite*, [variável\[](./arrays.md)\]\
**spritepoly** ( *número_do_sprite*, [variável\[](./arrays.md)\] )\
**spritepoly** *número_do_sprite*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**spritepoly** ( *número_do_sprite*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**spritepoly** *número_do_sprite*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**spritepoly** ( *número_do_sprite*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )

### Descrição

Cria um sprite a partir de uma lista de pontos que representam um polígono. Os lados do polígono são definidos pelos valores guardados no array, que devem estar guardados como pares x,y, uns a seguir aos outros. O comprimento de um array unidimensional a dividir por 2, ou o número de linhas de um array bidimensional, define o número de pontos.

O polígono é deslocado automaticamente para o canto superior esquerdo do sprite, por isso não interessa onde é desenhado — as coordenadas negativas não são problema. O sprite fica com o tamanho exato para conter o polígono e a espessura de caneta ([penwidth](./penwidth.md)) com que é desenhado, porque metade da espessura de uma linha fica fora da forma que contorna.

Os arrays unidimensionais e as listas têm de ter pelo menos seis valores e um número par de valores. Um array bidimensional pode ter 3 ou mais linhas, mas tem de ter duas colunas.

### Exemplo

    # criar uma seta que roda e segue o rato
    spritedim 1
    color darkblue, blue
    penwidth 2
    spritepoly 0, {15,0, 30,10, 25,10, 25,30, 5,30, 5,10, 0,10}

    color grey
    rect 0,0,500,500
    spriteshow 0
    s = 1
    ds = .1
    r = 0
    while true
       spriteplace 0, mousex, mousey, s, r
       r = r + .1
       if s > 5 or s < 1 then ds = ds * -1
       s = s + ds
       pause .1
    end while

### Ver também

[Poly](./poly.md), [Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### Histórico

|            |                                               |
|------------|-----------------------------------------------|
| 0.9.9.70 | Novo nesta versão |
| 1.99.99.55 | Acrescentado o suporte para listas bidimensionais |
| 1.99.99.72 | Os \[\] passaram a ser obrigatórios ao passar uma variável array |
| 2.1.2 | O polígono passou a ser colocado corretamente onde quer que seja desenhado, e o sprite tem em conta a espessura da caneta |
