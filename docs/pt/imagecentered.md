---
title: "ImageCentered"
sidebar_label: "ImageCentered"
---

## ImageCentered (Instrução)

### Formato

**imagecentered** [imagem](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)\
**imagecentered** [imagem](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [escala](./floatexpressions.md)\
**imagecentered** [imagem](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [escala](./floatexpressions.md), [radianos](./floatexpressions.md)\
**imagecentered** [imagem](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [escala](./floatexpressions.md), [radianos](./floatexpressions.md), [opacidade](./floatexpressions.md)

### Descrição

Desenha na área de gráficos uma imagem guardada em memória, com o centro em (*x*, *y*), opcionalmente ampliada, rodada e parcialmente transparente. Ao contrário de [ImageDraw](./imagedraw.md) (que posiciona pelo canto superior esquerdo e não altera nada), esta instrução centra a imagem no ponto — útil para sprites, mostradores e tudo o que se roda em torno do meio. A imagem guardada não é alterada.

- *escala* — fator de tamanho (1.0 = tamanho original). Predefinição: 1.0.
- *radianos* — rotação em torno do centro, em radianos (veja [Radians](./radians.md)). Predefinição: 0.
- *opacidade* — de 0.0 (invisível) a 1.0 (opaca). Predefinição: 1.0.

A suavização do resultado ampliado/rodado segue [ImageSmooth](./imagesmooth.md).

### Exemplo

    a = imageload("wheel.png")
    for angle = 0 to 350 step 10
        clg
        imagecentered a, 150, 150, 1.0, radians(angle)
        refresh
        pause 0.05
    next angle

### Ver também

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
