---
title: "ImageSmooth"
sidebar_label: "ImageSmooth"
---

## ImageSmooth (स्टेटमेंट)

### प्रारूप

**imagesmooth** [चालू](./booleanexpressions.md)

### विवरण

बाद में होने वाले इमेज परिवर्तनों के लिए स्मूथिंग चालू या बंद करता है। *चालू* सत्य होने पर, इमेज का पैमाना बदलने या उसे घुमाने वाली संक्रियाएँ स्मूथ (एंटी-एलियास्ड, बाइलिनियर) सैंपलिंग करती हैं; असत्य होने पर तेज़ nearest-neighbor सैंपलिंग करती हैं, जो तेज़ है और पिक्सेलों के तीखे किनारे बनाए रखती है।

यह एक सेटिंग [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageCentered](./imagecentered.md), [ImageTransformed](./imagetransformed.md) और [ImageDraw](./imagedraw.md) के पैमाने वाले रूप पर लागू होती है। फिर से बदलने तक यह लागू रहती है।

### उदाहरण

    imagesmooth false        # पैमाना बदलते समय पिक्सेल कला को तीखा रखें
    a = imageload("pixels.png")
    imageresize a, 4.0
    imagedraw a, 0, 0

### यह भी देखें

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
