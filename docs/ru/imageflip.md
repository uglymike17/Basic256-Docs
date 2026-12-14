---
title: "ImageFlip"
sidebar_label: "ImageFlip"
---

## ImageFlip (Оператор)

### Формат

**imageflip** [изображение](./stringexpressions.md), [по_горизонтали](./booleanexpressions.md)\
**imageflip** [изображение](./stringexpressions.md), [по_горизонтали](./booleanexpressions.md), [по_вертикали](./booleanexpressions.md)

### Описание

Зеркально отражает изображение в памяти; изменяется само изображение. *изображение* — это идентификатор, возвращённый [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) или [ImageCopy](./imagecopy.md).

- *по_горизонтали* — если истина, изображение отражается слева направо.
- *по_вертикали* — если истина, изображение отражается сверху вниз. Если не указано, вертикального отражения нет.

### Пример

    a = imageload("arrow.png")
    imageflip a, true        # повернуть стрелку в другую сторону
    imagedraw a, 0, 0

### См. также

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
