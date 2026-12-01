---
title: "Text"
sidebar_label: "Text"
---

## Text (Instrução)

### Formato

**text** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_string](./stringexpressions.md)\
**text** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_string](./stringexpressions.md) )

### Descrição

Pinta uma string de texto na área de gráficos, em [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), com a cor e o tipo de letra atuais.

As coordenadas podem ser números inteiros ou frações. São medidas em píxeis, a não ser que tenha sido definida uma [Window](./window.md); nesse caso, usam as unidades definidas por essa janela.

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

[Font](./font.md), [Text](./text.md), [TextHeight](./textheight.md), [TextWidth](./textwidth.md), [Window](./window.md)

### Histórico

|       |                |
|-------|----------------|
| 0.9.4 | Novo nesta versão |
