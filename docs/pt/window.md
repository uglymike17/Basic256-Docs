---
title: "Window"
sidebar_label: "Window"
---

## Window (Instrução)

### Formato

**window** [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md)\
**window** ( [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md) )\
**window**

### Descrição

Dá à área de gráficos coordenadas à sua escolha. [x1](./numericexpressions.md),[y1](./numericexpressions.md) passa a ser o canto superior esquerdo da área de desenho e [x2](./numericexpressions.md),[y2](./numericexpressions.md) o canto inferior direito. Todas as instruções de desenho passam então a trabalhar nessas unidades em vez de em píxeis, por isso **window -1,-1,1,1** põe 0,0 no meio do ecrã.

**window** sem argumentos volta aos píxeis simples. É o estado em que um programa começa, e comporta-se exatamente como se tivesse escrito **window** 0, 0, [GraphWidth](./graphwidth.md), [GraphHeight](./graphheight.md).

A ordem dos argumentos escolhe o sentido de cada eixo, porque y1 fica sempre em cima e y2 sempre em baixo:

|                        |                                                         |
|------------------------|---------------------------------------------------------|
| **window** -1,-1,1,1   | y cresce para baixo, como normalmente no ecrã |
| **window** -1,1,1,-1   | y cresce para cima, como no papel milimétrico |

O mesmo vale para x, por isso **window** 1,-1,-1,1 faz x ir da direita para a esquerda.

[Pixel](./pixel.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [ClickX](./clickx.md) e [ClickY](./clicky.md) devolvem valores nas mesmas unidades, por isso pode encontrar outra vez o que desenhou.

[PenWidth](./penwidth.md) e [Font](./font.md) mantêm os seus tamanhos em píxeis. Uma linha não fica mais grossa, nem as letras maiores, só porque a janela torna grande uma unidade.

Uma imagem mantém o seu tamanho em píxeis pela mesma razão. [Imgload](./imgload.md), [GetSlice](./getslice.md) e [PutSlice](./putslice.md) recebem a posição em unidades da janela, mas a imagem ou a fatia é pintada no seu tamanho real. Use o argumento de escala de [Imgload](./imgload.md) para pintar uma imagem maior ou mais pequena.

A janela pertence àquilo em que está a desenhar, por isso acompanha [SetGraph](./setgraph.md) para uma imagem e de volta. O mesmo **window** -1,-1,1,1 cobre tanto uma imagem pequena como toda a área de gráficos.

Uma janela que não tenha a mesma forma que a área de gráficos estica o que desenha, por isso um [Circle](./circle.md) sai oval. Uma janela sem largura ou sem altura é um erro.

### Exemplo

    graphsize 300,300
    clg
    window -1.5, 1.5, 1.5, -1.5

    color black
    line -1.5, 0, 1.5, 0
    line 0, -1.5, 0, 1.5

    color red, clear
    penwidth 2
    circle 0, 0, 1

    color blue
    penwidth 1
    for a = -1.5 to 1.5 step 0.005
       plot a, sin(a * 3) * 0.7
    next a

desenha\
![Window](@site/static/img/wiki/window.png)

O círculo tem raio 1 e a curva vai de -1.5 a 1.5, com 0,0 no meio e y a crescer para cima. Nada no programa precisa de saber quantos píxeis de largura tem a área de gráficos.

### Ver também

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [ClickX](./clickx.md), [ClickY](./clicky.md), [Font](./font.md), [GetSlice](./getslice.md), [GraphSize](./graphsize.md), [Imgload](./imgload.md), [Line](./line.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Pixel](./pixel.md), [Plot](./plot.md), [Poly](./poly.md), [PutSlice](./putslice.md), [Rect](./rect.md), [SetGraph](./setgraph.md), [Stamp](./stamp.md), [Text](./text.md)

### Histórico

|         |                                                                                                   |
|---------|---------------------------------------------------------------------------------------------------|
| 2.1.2 | Novo nesta versão |
| 2.3 | [Imgload](./imgload.md), [GetSlice](./getslice.md) e [PutSlice](./putslice.md) seguem a janela |
