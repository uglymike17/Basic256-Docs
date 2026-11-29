---
title: "ImageCrop"
sidebar_label: "ImageCrop"
---

## ImageCrop (स्टेटमेंट)

### प्रारूप

**imagecrop** [इमेज](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [चौड़ाई](./integerexpressions.md), [ऊँचाई](./integerexpressions.md)

### विवरण

मेमोरी में रखी इमेज को (*x*, *y*) से शुरू होने वाले, दी गई *चौड़ाई* और *ऊँचाई* (पिक्सेल में) वाले आयत तक काटता है। बदलाव उसी इमेज में होता है — *इमेज* वह पहचानकर्ता है जो [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) या [ImageCopy](./imagecopy.md) लौटाते हैं।

सटीक सीमाएँ देने के बजाय एक समान किनारी अपने-आप काटने के लिए [ImageAutoCrop](./imageautocrop.md) देखें।

### उदाहरण

    a = imageload("photo.png")
    imagecrop a, 10, 10, 100, 100   # 100x100 का हिस्सा रखें
    imagedraw a, 0, 0

### यह भी देखें

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
