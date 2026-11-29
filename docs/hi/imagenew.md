---
title: "ImageNew"
sidebar_label: "ImageNew"
---

## ImageNew (फ़ंक्शन)

### प्रारूप

**imagenew** ( [चौड़ाई](./integerexpressions.md), [ऊँचाई](./integerexpressions.md) )\
**imagenew** ( [चौड़ाई](./integerexpressions.md), [ऊँचाई](./integerexpressions.md), [रंग](./integerexpressions.md) )

[आंतरिक_इमेज_पहचानकर्ता](./stringexpressions.md) लौटाता है

### विवरण

मेमोरी में दी गई *चौड़ाई* और *ऊँचाई* (पिक्सेल में) की एक नई, खाली इमेज बनाता है और दूसरे Image\* फ़ंक्शनों और स्टेटमेंटों के साथ इस्तेमाल के लिए उसका पहचानकर्ता स्ट्रिंग के रूप में लौटाता है।

इमेज *रंग* से भरी जाती है (देखें [Rgb](./rgb.md))। *रंग* छोड़ने पर वह पूरी तरह पारदर्शी होती है, ताकि आप उस पर बनाकर बाद में उसे किसी पृष्ठभूमि पर बिना पीछे ठोस आयत के लगा सकें।

काम ख़त्म होने पर इमेज को [Unload](./unload.md) से मुक्त करें।

### उदाहरण

    a = imagenew(100, 100)          # पारदर्शी 100x100 इमेज
    b = imagenew(64, 64, rgb(255,0,0))  # ठोस लाल 64x64 इमेज
    imagedraw a, 10, 10
    imagedraw b, 120, 10

### यह भी देखें

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
