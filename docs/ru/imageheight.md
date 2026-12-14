---
title: "ImageHeight"
sidebar_label: "ImageHeight"
---

## ImageHeight (Функция)

### Формат

**imageheight** ( [внутренний_идентификатор_изображения](./stringexpressions.md))

возвращает [высоту](./integerexpressions.md)

### Описание

Возвращает высоту изображения в памяти.

### Пример

    # показывает размер выбранного файла изображения (не выводя его)
    f = openfiledialog("","","Image Files (*.png *.jpg *.bmp)")
    a = imageload(f)
    print imagewidth(a), imageheight(a)

### См. также

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### История

|      |                |
|------|----------------|
| 1.99 | Новое в этой версии |
