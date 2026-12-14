---
title: "ImageAutoCrop"
sidebar_label: "ImageAutoCrop"
---

## ImageAutoCrop (Оператор)

### Формат

**imageautocrop** [изображение](./stringexpressions.md)\
**imageautocrop** [изображение](./stringexpressions.md), [цвет](./integerexpressions.md)

### Описание

Обрезает однородную рамку вокруг изображения в памяти, уменьшая его до наименьшего прямоугольника, в котором есть содержимое. Изменяется само изображение — *изображение* — это идентификатор, возвращённый [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) или [ImageCopy](./imagecopy.md).

- Без *цвета* удаляются полностью прозрачные края изображения.
- С *цветом* (см. [Rgb](./rgb.md)) вместо этого удаляются края, состоящие целиком из этого цвета.

Чтобы обрезать до точного прямоугольника, а не по содержимому, используйте [ImageCrop](./imagecrop.md).

### Пример

    a = imageload("scan.png")
    imageautocrop a, rgb(255,255,255)   # обрезать белые поля
    print imagewidth(a) + " x " + imageheight(a)

### См. также

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
