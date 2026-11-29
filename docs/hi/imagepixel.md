---
title: "ImagePixel"
sidebar_label: "ImagePixel"
---

## ImagePixel (फ़ंक्शन)

### प्रारूप

**imagepixel** ( [इमेज](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md) )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

मेमोरी में रखी इमेज में (*x*, *y*) पर स्थित पिक्सेल का रंग लौटाता है, अल्फ़ा (पारदर्शिता) चैनल समेत एक पूर्णांक के रूप में। *इमेज* वह पहचानकर्ता है जो [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) या [ImageCopy](./imagecopy.md) लौटाते हैं।

पिक्सेल सेट करने के लिए [ImageSetPixel](./imagesetpixel.md) इस्तेमाल करें।

### उदाहरण

    a = imageload("photo.png")
    c = imagepixel(a, 0, 0)
    print "top-left pixel color value: " + c

### यह भी देखें

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
