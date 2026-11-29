---
title: "ImageSetPixel"
sidebar_label: "ImageSetPixel"
---

## ImageSetPixel (स्टेटमेंट)

### प्रारूप

**imagesetpixel** [इमेज](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [रंग](./integerexpressions.md)\
**imagesetpixel** [इमेज](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)

### विवरण

मेमोरी में रखी इमेज में (*x*, *y*) पर एक पिक्सेल को *रंग* पर सेट करता है (देखें [Rgb](./rgb.md))। *इमेज* वह पहचानकर्ता है जो [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) या [ImageCopy](./imagecopy.md) लौटाते हैं।

*रंग* छोड़ने पर वर्तमान पेन रंग ([Color](./color.md) से सेट) इस्तेमाल होता है।

पिक्सेल वापस पढ़ने के लिए [ImagePixel](./imagepixel.md) इस्तेमाल करें।

### उदाहरण

    a = imagenew(50, 50, rgb(0,0,0))
    for x = 0 to 49
        imagesetpixel a, x, x, rgb(255,255,0)   # पीली विकर्ण रेखा
    next x
    imagedraw a, 0, 0

### यह भी देखें

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
