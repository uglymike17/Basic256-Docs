---
title: "ImageTransformed"
sidebar_label: "ImageTransformed"
---

## ImageTransformed (स्टेटमेंट)

### प्रारूप

**imagetransformed** [इमेज](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md)\
**imagetransformed** [इमेज](./stringexpressions.md), [x1](./integerexpressions.md), [y1](./integerexpressions.md), [x2](./integerexpressions.md), [y2](./integerexpressions.md), [x3](./integerexpressions.md), [y3](./integerexpressions.md), [x4](./integerexpressions.md), [y4](./integerexpressions.md), [अपारदर्शिता](./floatexpressions.md)

### विवरण

मेमोरी में रखी इमेज को ग्राफ़िक्स आउटपुट पर इस तरह मोड़कर बनाता है कि उसके चारों कोने आपके दिए चार बिंदुओं पर पहुँचें। इससे आप इमेज को किसी भी चतुर्भुज में ढाल सकते हैं — परिप्रेक्ष्य (perspective) प्रभावों, दीवारों पर प्रक्षेपण आदि के लिए। सेव की गई इमेज नहीं बदलती।

कोने इस क्रम में दिए जाते हैं:

1. (*x1*, *y1*) — इमेज का ऊपरी बायाँ कोना
2. (*x2*, *y2*) — ऊपरी दायाँ कोना
3. (*x3*, *y3*) — निचला दायाँ कोना
4. (*x4*, *y4*) — निचला बायाँ कोना

*अपारदर्शिता* 0.0 (अदृश्य) से 1.0 (अपारदर्शी) तक है और डिफ़ॉल्ट 1.0 है। स्मूथिंग [ImageSmooth](./imagesmooth.md) के अनुसार होती है।

### उदाहरण

    a = imageload("poster.png")
    # पोस्टर को दूरी की ओर झुकाएँ
    imagetransformed a, 50, 20, 250, 60, 260, 220, 40, 200

### यह भी देखें

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
