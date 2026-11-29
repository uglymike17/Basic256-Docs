---
title: "ImageAutoCrop"
sidebar_label: "ImageAutoCrop"
---

## ImageAutoCrop (स्टेटमेंट)

### प्रारूप

**imageautocrop** [इमेज](./stringexpressions.md)\
**imageautocrop** [इमेज](./stringexpressions.md), [रंग](./integerexpressions.md)

### विवरण

मेमोरी में रखी इमेज से एक समान किनारी काटकर उसे उस सबसे छोटे आयत तक घटा देता है जिसमें काम की सामग्री है। बदलाव उसी इमेज में होता है — *इमेज* वह पहचानकर्ता है जो [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) या [ImageCopy](./imagecopy.md) लौटाते हैं।

- *रंग* न देने पर इमेज के पूरी तरह पारदर्शी किनारे हटाए जाते हैं।
- *रंग* देने पर (देखें [Rgb](./rgb.md)) पूरी तरह उस रंग से बने किनारे हटाए जाते हैं।

सामग्री के बजाय किसी सटीक आयत तक काटने के लिए [ImageCrop](./imagecrop.md) इस्तेमाल करें।

### उदाहरण

    a = imageload("scan.png")
    imageautocrop a, rgb(255,255,255)   # सफ़ेद हाशिए काट दें
    print imagewidth(a) + " x " + imageheight(a)

### यह भी देखें

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
