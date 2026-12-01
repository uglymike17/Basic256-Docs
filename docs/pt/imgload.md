---
title: "Imgload"
sidebar_label: "Imgload"
---

## Imgload (Instrução)

### Formato

**imgload** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [nome_do_ficheiro](./stringexpressions.md)\
**imgload** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [nome_do_ficheiro](./stringexpressions.md) )\
**imgload** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [nome_do_ficheiro](./stringexpressions.md)\
**imgload** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [nome_do_ficheiro](./stringexpressions.md) )\
**imgload** [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [expressão_rotação](./floatexpressions.md), [nome_do_ficheiro](./stringexpressions.md)\
**imgload** ( [posição_x](./numericexpressions.md), [posição_y](./numericexpressions.md), [expressão_escala](./floatexpressions.md), [expressão_rotação](./floatexpressions.md), [nome_do_ficheiro](./stringexpressions.md) )\

### Descrição

Carrega uma imagem ou fotografia de um ficheiro e pinta-a na área de gráficos.\
Os parâmetros [posição_x](./numericexpressions.md) e [posição_y](./numericexpressions.md) indicam a posição no ecrã do CENTRO da imagem carregada. Este comportamento é diferente do de todas as outras instruções gráficas. O eixo de rotação é também esse ponto CENTRAL.\
A instrução Imgload lê os formatos de imagem mais comuns, incluindo: BMP (Windows Bitmap), GIF (Graphic Interchange Format), JPG/JPEG (Joint Photographic Experts Group) e PNG (Portable Network Graphics).\
Opcionalmente, amplia ou reduz a imagem carregada segundo a escala indicada (1 = tamanho normal). Também pode, opcionalmente, rodar a imagem de um certo ângulo em torno do seu centro (no sentido dos ponteiros do relógio, em radianos).

As coordenadas podem ser números inteiros ou frações. São medidas em píxeis, a não ser que tenha sido definida uma [Window](./window.md); nesse caso, usam as unidades definidas por essa janela.

A imagem em si é sempre medida em píxeis. Uma janela posiciona o centro dela mas não a torna maior nem mais pequena, tal como não altera [PenWidth](./penwidth.md) nem [Font](./font.md). Use o argumento de escala acima para mudar o tamanho com que a imagem é pintada.

### Ver também

[Font](./font.md), [Imgload](./imgload.md), [Imgsave](./imgsave.md), [PenWidth](./penwidth.md), [Window](./window.md)

### Histórico

|        |                                                       |
|--------|-------------------------------------------------------|
| 0.9.6l | Novo nesta versão |
| 2.3 | O centro pode ser indicado em unidades de [Window](./window.md) |
