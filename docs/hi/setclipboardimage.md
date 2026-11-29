---
title: "Setclipboardimage"
sidebar_label: "Setclipboardimage"
---

## SetClipboardImage (स्टेटमेंट)

### प्रारूप

**SetClipboardImage** ( [आंतरिक_इमेज_पहचानकर्ता](./stringexpressions.md) )

### विवरण

मेमोरी में रखी इमेज को सिस्टम क्लिपबोर्ड पर कॉपी करता है।

### उदाहरण

    clg
    color blue
    rect 10,10,10,10

    a = imagecopy(0,0,100,100)
    setclipboardimage a

    clg

    b = getclipboardimage
    imagedraw b, 0,0
    imagedraw b, 100,100

### यह भी देखें

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)
ImageAutoCrop, ImageCentered, [ImageCopy](./imagecopy.md), ImageCrop, [ImageDraw](./imagedraw.md), ImageFlip, [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), ImageNew, ImagePixel, [ImageResize](./imageresize.md), ImageRotate, ImageSetPixel, ImageSmooth, ImageTransformed, [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### इतिहास

|         |                |
|---------|----------------|
| 2.0.0.8 | इस संस्करण में नया |
