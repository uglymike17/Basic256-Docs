---
title: "Setclipboardimage"
sidebar_label: "Setclipboardimage"
---

## SetClipboardImage (Оператор)

### Формат

**SetClipboardImage** ( [внутренний_идентификатор_изображения](./stringexpressions.md) )

### Описание

Копирует изображение из памяти в системный буфер обмена.

### Пример

    clg
    color blue
    rect 10,10,10,10

    a = imagecopy(0,0,100,100)
    setclipboardimage a

    clg

    b = getclipboardimage
    imagedraw b, 0,0
    imagedraw b, 100,100

### См. также

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)
ImageAutoCrop, ImageCentered, [ImageCopy](./imagecopy.md), ImageCrop, [ImageDraw](./imagedraw.md), ImageFlip, [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), ImageNew, ImagePixel, [ImageResize](./imageresize.md), ImageRotate, ImageSetPixel, ImageSmooth, ImageTransformed, [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### История

|         |                |
|---------|----------------|
| 2.0.0.8 | Новое в этой версии |
