---
title: "ImageRotate"
sidebar_label: "ImageRotate"
---

## ImageRotate (Оператор)

### Формат

**imagerotate** [изображение](./stringexpressions.md), [радианы](./floatexpressions.md)

### Описание

Поворачивает изображение в памяти на *радианы* (для перевода из градусов см. [Radians](./radians.md)); изменяется само изображение. *изображение* — это идентификатор, возвращённый [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) или [ImageCopy](./imagecopy.md).

Изображение по мере необходимости увеличивается, чтобы повёрнутая картинка поместилась; открывшиеся углы прозрачны. Будет ли поворот сглаженным или с резкими краями, определяет [ImageSmooth](./imagesmooth.md).

Чтобы нарисовать повёрнутую копию, не меняя сохранённое изображение, используйте [ImageCentered](./imagecentered.md) или [ImageTransformed](./imagetransformed.md).

### Пример

    a = imageload("sprite.png")
    imagerotate a, radians(45)
    imagedraw a, 100, 100

### См. также

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
