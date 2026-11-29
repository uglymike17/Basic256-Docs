---
title: "ImageResize"
sidebar_label: "ImageResize"
---

## ImageResize (स्टेटमेंट)

### प्रारूप

**imageresize** [आंतरिक_इमेज_पहचानकर्ता](./stringexpressions.md), [पैमाना](./floatexpressions.md)\
**imageresize** [आंतरिक_इमेज_पहचानकर्ता](./stringexpressions.md), [चौड़ाई](./integerexpressions.md), [ऊँचाई](./integerexpressions.md)\

### विवरण

मेमोरी में रखी इमेज का आकार बदलता है।

### उदाहरण

    f = openfiledialog("","","Image Files (*.png *.jpg *.bmp)")
    a = imageload(f)

    ## आधे आकार में दिखाएँ
    imageresize a, .5
    imagedraw a,100,100

    # 127x72 का थंबनेल दिखाएँ
    imageresize a, 128, 72
    imagedraw a, 10,10

### यह भी देखें

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### इतिहास

|      |                |
|------|----------------|
| 1.99 | इस संस्करण में नया |
