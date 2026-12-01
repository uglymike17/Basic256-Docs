---
title: "SetGraph"
sidebar_label: "SetGraph"
---

## SetGraph (Instrução)

### Formato

**setgraph** [identificador_interno_da_imagem](./stringexpressions.md)\
**setgraph** ( [identificador_interno_da_imagem](./stringexpressions.md) )\
**setgraph**\
**setgraph** ( )

### Descrição

Redireciona todo o desenho para uma imagem guardada em memória, ou devolve-o à área de gráficos.

Com um identificador devolvido por [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) ou [ImageCopy](./imagecopy.md), todas as instruções de desenho que se seguem — [Plot](./plot.md), [Line](./line.md), [Rect](./rect.md), [Circle](./circle.md), [Ellipse](./ellipse.md), [Arc](./arc.md), [Chord](./chord.md), [Pie](./pie.md), [Poly](./poly.md), [Text](./text.md), [Stamp](./stamp.md), [ImageDraw](./imagedraw.md), etc. — pintam nessa imagem em vez de no ecrã.

Sem argumento, ou com uma string vazia, o desenho volta à área de gráficos.

Enquanto o desenho está redirecionado para uma imagem:

- [GraphWidth](./graphwidth.md) e [GraphHeight](./graphheight.md) devolvem o tamanho da imagem, e não o da janela de gráficos.
- [Clg](./clg.md) limpa a imagem.
- [Pixel](./pixel.md) lê da imagem, e [ImgSave](./imgsave.md) guarda a imagem.
- [GetSlice](./getslice.md) e [SpriteDim](./spritedim.md) tiram os píxeis da imagem.
- [Refresh](./refresh.md) e [FastGraphics](./fastgraphics.md) não têm efeito, porque não se está a desenhar nada no ecrã.

Fazer [Unload](./unload.md) da imagem em que se está a desenhar devolve automaticamente o desenho à área de gráficos.

### Erros

Se o valor for um identificador de imagem mas não houver nenhuma imagem carregada com ele, é provocado o erro ERROR_IMAGERESOURCE e o desenho volta à área de gráficos. Se o valor nem sequer for um identificador de imagem, é provocado o erro ERROR_INVALIDRESOURCE e o destino do desenho fica como estava. Veja [Códigos de erro](./errorcodes.md).

### Exemplo

    graphsize 300,300
    clg

    color blue
    circle 50,50,50

    # copiar para a memória o canto superior esquerdo da janela
    i = imagecopy(0,0,100,100)

    # desenhar na cópia, e não no ecrã
    setgraph i
    color red
    rect 0,0,20,20

    # voltar a desenhar no ecrã
    setgraph
    color green
    rect 0,150,150,150

    # pôr a cópia modificada por cima do quadrado verde
    imagedraw i, 0, 150
    refresh
    unload i

### Ver também

[Clg](./clg.md), [GraphHeight](./graphheight.md), [GraphWidth](./graphwidth.md), [ImageCopy](./imagecopy.md), [ImageDraw](./imagedraw.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImgSave](./imgsave.md), [Pixel](./pixel.md), [Unload](./unload.md)

### Disponibilidade

Existia no BASIC-256 2.0, juntamente com as instruções Image\*, mas não estava documentado. Descrito aqui a partir do código-fonte do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
