---
title: "ImageTransformed"
sidebar_label: "ImageTransformed"
---

## ImageTransformed (Instrução)

### Formato

**imagetransformed** [imagem](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md)\
**imagetransformed** [imagem](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md), [opacidade](./floatexpressions.md)

### Descrição

Desenha na área de gráficos uma imagem guardada em memória, deformada de modo a que os seus quatro cantos fiquem nos quatro pontos que indicar. Isto permite inclinar uma imagem para qualquer quadrilátero — para efeitos de perspetiva, paredes projetadas, etc. A imagem guardada não é alterada.

Os pontos dos cantos são dados por esta ordem:

1. (*x1*, *y1*) — canto superior esquerdo da imagem
2. (*x2*, *y2*) — canto superior direito
3. (*x3*, *y3*) — canto inferior direito
4. (*x4*, *y4*) — canto inferior esquerdo

A *opacidade* vai de 0.0 (invisível) a 1.0 (opaca); a predefinição é 1.0. A suavização segue [ImageSmooth](./imagesmooth.md).

### Exemplo

    a = imageload("poster.png")
    # inclinar o cartaz para o fundo
    imagetransformed a, 50, 20, 250, 60, 260, 220, 40, 200

### Ver também

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Disponibilidade

BASIC-256 2.0 e posteriores. Documentado a partir do [projeto de continuação do BASIC-256 v2.1](https://github.com/uglymike17/basic256).
