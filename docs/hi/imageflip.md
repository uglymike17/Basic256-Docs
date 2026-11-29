---
title: "ImageFlip"
sidebar_label: "ImageFlip"
---

## ImageFlip (स्टेटमेंट)

### प्रारूप

**imageflip** [इमेज](./stringexpressions.md), [क्षैतिज](./booleanexpressions.md)\
**imageflip** [इमेज](./stringexpressions.md), [क्षैतिज](./booleanexpressions.md), [ऊर्ध्वाधर](./booleanexpressions.md)

### विवरण

मेमोरी में रखी इमेज का उसी जगह दर्पण-प्रतिबिंब बनाता है। *इमेज* वह पहचानकर्ता है जो [ImageNew](./imagenew.md), [ImageLoad](./imageload.md) या [ImageCopy](./imagecopy.md) लौटाते हैं।

- *क्षैतिज* — सत्य होने पर इमेज बाएँ से दाएँ पलटती है।
- *ऊर्ध्वाधर* — सत्य होने पर इमेज ऊपर से नीचे पलटती है। छोड़ने पर ऊर्ध्वाधर पलटाव नहीं होता।

### उदाहरण

    a = imageload("arrow.png")
    imageflip a, true        # दूसरी ओर इशारा करे
    imagedraw a, 0, 0

### यह भी देखें

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
