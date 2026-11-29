---
title: "ImageRotate"
sidebar_label: "ImageRotate"
---

## ImageRotate (स्टेटमेंट)

### प्रारूप

**imagerotate** [इमेज](./stringexpressions.md), [रेडियन](./floatexpressions.md)

### विवरण

मेमोरी में रखी इमेज को उसी जगह *रेडियन* जितना घुमाता है (डिग्री से बदलने के लिए देखें [Radians](./radians.md))। *इमेज* वह पहचानकर्ता है जो [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) या [ImageCopy](./imagecopy.md) लौटाते हैं।

घुमाई गई तस्वीर समा सके, इसके लिए इमेज ज़रूरत भर बड़ी की जाती है; नए खुले कोने पारदर्शी होते हैं। घुमाव स्मूथ होगा या तीखे किनारों वाला, यह [ImageSmooth](./imagesmooth.md) तय करता है।

सेव की गई इमेज बदले बिना घुमाई हुई प्रति बनाने के लिए [ImageCentered](./imagecentered.md) या [ImageTransformed](./imagetransformed.md) इस्तेमाल करें।

### उदाहरण

    a = imageload("sprite.png")
    imagerotate a, radians(45)
    imagedraw a, 100, 100

### यह भी देखें

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
