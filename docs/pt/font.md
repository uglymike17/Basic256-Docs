---
title: "Font"
sidebar_label: "Font"
---

## Font (Instrução)

### Formato

font [nome_do_tipo_de_letra](./stringexpressions.md), [tamanho_em_pontos](./floatexpressions.md), [espessura](./floatexpressions.md)\
font ( [nome_do_tipo_de_letra](./stringexpressions.md), [tamanho_em_pontos](./floatexpressions.md), [espessura](./floatexpressions.md) )

### Descrição

Define o tipo de letra usado pelo comando text como [nome_do_tipo_de_letra](./stringexpressions.md). O tamanho com que o tipo de letra é desenhado no ecrã é indicado em pontos (1/72“). O terceiro valor representa a espessura do traço (de 1 a 100) usada para desenhar o texto no ecrã. Espessuras típicas: fina=25, normal=50 e negrito=75.

|                                                  |
|--------------------------------------------------|
| ![Tipos de letra comuns do Windows](@site/static/img/wiki/commonwindowsfonts.png) |
| Tipos de letra comuns do Windows                 |

### Exemplo

    color grey
    rect 0,0,graphwidth,graphheight
    color red
    font "Times New Roman",18,50
    text 10,100,"This is Times New Roman"
    color darkgreen
    font "Tahoma",28,100
    text 10,200,"This is BOLD!"

desenha\
![fonttext.png](@site/static/img/wiki/en/fonttext.png)

### Ver também

[Font](./font.md), [Text](./text.md), [TextHeight](./textheight.md), [TextWidth](./textwidth.md)

### Novo na versão

0.9.4
