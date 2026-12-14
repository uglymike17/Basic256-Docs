---
title: "ImageCentered"
sidebar_label: "ImageCentered"
---

## ImageCentered (Оператор)

### Формат

**imagecentered** [изображение](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)\
**imagecentered** [изображение](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [масштаб](./floatexpressions.md)\
**imagecentered** [изображение](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [масштаб](./floatexpressions.md), [радианы](./floatexpressions.md)\
**imagecentered** [изображение](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [масштаб](./floatexpressions.md), [радианы](./floatexpressions.md), [непрозрачность](./floatexpressions.md)

### Описание

Рисует изображение из памяти в окне графики так, чтобы его центр оказался в точке (*x*, *y*), при необходимости с масштабом, поворотом и частичной прозрачностью. В отличие от [ImageDraw](./imagedraw.md) (который располагает изображение по левому верхнему углу и ничего не меняет), этот оператор центрирует картинку на точке — удобно для спрайтов, циферблатов и всего, что вращается вокруг своей середины. Сохранённое изображение не меняется.

- *масштаб* — множитель размера (1.0 = исходный размер). По умолчанию 1.0.
- *радианы* — поворот вокруг центра в радианах (см. [Radians](./radians.md)). По умолчанию 0.
- *непрозрачность* — от 0.0 (невидимо) до 1.0 (непрозрачно). По умолчанию 1.0.

Сглаживание масштабированного или повёрнутого результата определяется [ImageSmooth](./imagesmooth.md).

### Пример

    a = imageload("wheel.png")
    for angle = 0 to 350 step 10
        clg
        imagecentered a, 150, 150, 1.0, radians(angle)
        refresh
        pause 0.05
    next angle

### См. также

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
