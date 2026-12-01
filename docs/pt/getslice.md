---
title: "Getslice"
sidebar_label: "Getslice"
---

## GetSlice (Função)

### Formato

**getslice** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md), [altura](./numericexpressions.md) )\
**getslice** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [largura](./numericexpressions.md), [altura](./numericexpressions.md), [camada](./sliceconstants.md) )

devolve uma [lista de valores](./lists.md)

### Descrição

Devolve um array bidimensional com os píxeis do retângulo definido pelos parâmetros.

[posição_x](./numericexpressions.md) e [posição_y](./numericexpressions.md) são o canto superior esquerdo do retângulo. São medidas em píxeis, a não ser que tenha sido definida uma [Window](./window.md); nesse caso, usam as unidades definidas por essa janela, tal como em [Pixel](./pixel.md).

[largura](./numericexpressions.md) e [altura](./numericexpressions.md) são sempre um número de píxeis e nunca são alteradas por uma janela, porque são o tamanho do array que recebe. **getslice**(x, y, 10, 10) devolve dez píxeis por dez, seja qual for a janela definida, para que [PutSlice](./putslice.md) os possa repor exatamente como estavam.

A [camada](./sliceconstants.md) opcional indica de qual das camadas gráficas se leem os píxeis. A área de gráficos é desenhada em duas camadas — o que o programa pintou com [Plot](./plot.md), [Line](./line.md), [Rect](./rect.md) e as restantes, e os sprites que ficam por cima — e uma das [constantes de slice](./sliceconstants.md) escolhe entre elas:

|                  |                                                                            |
|------------------|----------------------------------------------------------------------------|
| **slice_all**    | As duas camadas tal como aparecem no ecrã. É o que obtém se omitir o argumento. |
| **slice_paint**  | Só o que o programa pintou, sem sprites                                    |
| **slice_sprite** | Só os sprites, com a pintura por baixo deixada transparente                |

**slice_paint** segue [SetGraph](./setgraph.md), por isso lê a imagem em que está a desenhar nesse momento. **slice_all** e **slice_sprite** leem sempre a própria área de gráficos, porque os sprites pertencem ao ecrã e não a uma imagem. Também leem as camadas tal como foram mostradas pela última vez, por isso um programa que usa [FastGraphics](./fastgraphics.md) deve fazer [Refresh](./refresh.md) antes de pedir qualquer uma delas.

### Exemplo

    clg
    color red
    plot 1,1
    color green
    plot 1,2
    color blue
    plot 2,1
    color yellow
    plot 2,2

    vals = getslice(1, 1, 2, 3)

    for rows = 0 to 2
      for cols = 0 to 1
        print "("+rows+","+cols+")="+vals[rows,cols]
      next cols
    next rows

mostra

    (0,0)=-65536
    (0,1)=-16776961
    (1,0)=-16711936
    (1,1)=-256
    (2,0)=0
    (2,1)=0

### Ver também

[GetSlice](./getslice.md), [Pixel](./pixel.md), [PutSlice](./putslice.md), [Slice Constants](./sliceconstants.md), [SpriteSlice](./spriteslice.md), [Window](./window.md)

### Novo na versão

0.9.6b

### Histórico

|            |                                                               |
|------------|---------------------------------------------------------------|
| 0.9.6b | Novo nesta versão |
| 1.99.99.65 | O valor devolvido passou a ser um array bidimensional de valores de píxeis |
| 2.3 | O canto pode ser indicado em unidades de [Window](./window.md) |
