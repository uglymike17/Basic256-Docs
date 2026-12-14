---
title: "ImageSmooth"
sidebar_label: "ImageSmooth"
---

## ImageSmooth (Оператор)

### Формат

**imagesmooth** [вкл](./booleanexpressions.md)

### Описание

Включает или выключает сглаживание для последующих преобразований изображений. Если *вкл* истинно, операции масштабирования и поворота используют сглаженную (билинейную, со сглаживанием краёв) выборку; если ложно — быструю выборку по ближайшему соседу, которая работает быстрее и сохраняет резкие края пикселей.

Эта одна настройка влияет на [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageCentered](./imagecentered.md), [ImageTransformed](./imagetransformed.md) и масштабированную форму [ImageDraw](./imagedraw.md). Она действует, пока её снова не изменят.

### Пример

    imagesmooth false        # сохранить пиксельную графику чёткой при масштабировании
    a = imageload("pixels.png")
    imageresize a, 4.0
    imagedraw a, 0, 0

### См. также

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### Доступность

BASIC-256 2.0 и новее. Описано по [проекту продолжения BASIC-256 v2.1](https://github.com/uglymike17/basic256).
