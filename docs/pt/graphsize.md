---
title: "Graphsize"
sidebar_label: "Graphsize"
---

## Graphsize (Instrução)

### Formato

**graphsize** [largura_gráfica](./integerexpressions.md), [altura_gráfica](./integerexpressions.md)\
**graphsize** ( [largura_gráfica](./integerexpressions.md), [altura_gráfica](./integerexpressions.md) )\
**graphsize** [largura_gráfica](./integerexpressions.md), [altura_gráfica](./integerexpressions.md), [escala](./floatexpressions.md)\
**graphsize** ( [largura_gráfica](./integerexpressions.md), [altura_gráfica](./integerexpressions.md), [escala](./floatexpressions.md) )

### Descrição

Muda o tamanho da área de gráficos e volta a desenhar a aplicação BASIC256.

largura_gráfica e altura_gráfica definem o tamanho da área de desenho em píxeis. Se uma delas for zero ou negativa, é usado o tamanho predefinido de 500 por 500.

A escala opcional amplia a forma como a área de desenho é mostrada no ecrã, sem mudar o seu tamanho. Com graphsize 200, 150, 3 o programa continua a desenhar numa área de 200 por 150, por isso [Graphwidth](./graphwidth.md) devolve 200 e o ponto 199, 149 continua a ser o canto inferior direito, mas a janela tem 600 por 450 e cada píxel aparece como um bloco de 3 por 3. As funções do rato ([Mousex](./mousex.md), [Mousey](./mousey.md), [Clickx](./clickx.md), [Clicky](./clicky.md)) também dão posições na área de 200 por 150, por isso um programa nunca tem de dividir pela escala. São permitidas frações: 1.5 mostra a área uma vez e meia maior e 0.5 mostra-a a metade do tamanho. Omitir a escala é o mesmo que uma escala de 1. A escala não pode ser zero.

Uma escala negativa vira a imagem ao contrário (roda-a 180 graus), além de a ampliar pelo valor do número, por isso -1 mostra a imagem rodada no seu tamanho normal. As coordenadas de desenho e as posições do rato não mudam.

A escala combina-se com o Zoom da janela de gráficos escolhido no menu Ver: uma escala de 2 vista com um zoom de 2:1 aparece quatro vezes maior. Um programa pode definir a escala, mas não pode ler nem mudar o zoom escolhido pelo utilizador.

### Exemplo

Uma tela pequena mostrada em grande, para pixel art com píxeis grossos:

    graphsize 32, 32, 12
    clg white
    color red
    rect 8, 8, 16, 16
    color black
    plot 12, 13
    plot 19, 13
    line 12, 20, 19, 20
    print graphwidth + " x " + graphheight

mostra\
32 x 32\
e apresenta o desenho de 32 por 32 numa janela de 384 por 384 (com o zoom 1:1 do menu Ver).

As posições do rato ficam na área de desenho, seja qual for a escala:

    graphsize 100, 100, 4
    clg
    color blue
    while true
        if clickb then
            circle clickx, clicky, 3
            print clickx + ", " + clicky
            clickclear
        end if
    end while

Um clique no meio da janela de 400 por 400 mostra 50, 50.

Uma escala negativa mostra o mesmo desenho rodado:

    graphsize 200, 100, -2
    clg
    color green
    text 10, 10, "Upside down"

### Ver também

[Clg](./clg.md), [FastGraphics](./fastgraphics.md), [Graphheight](./graphheight.md), [Graphsize](./graphsize.md), [Graphwidth](./graphwidth.md), [Mousex](./mousex.md), [Mousey](./mousey.md), [Refresh](./refresh.md)

### Histórico

|       |                |
|-------|----------------|
| 0.9.3 | Novo nesta versão |
