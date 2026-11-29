---
title: "ImageCentered"
sidebar_label: "ImageCentered"
---

## ImageCentered (स्टेटमेंट)

### प्रारूप

**imagecentered** [इमेज](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md)\
**imagecentered** [इमेज](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [पैमाना](./floatexpressions.md)\
**imagecentered** [इमेज](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [पैमाना](./floatexpressions.md), [रेडियन](./floatexpressions.md)\
**imagecentered** [इमेज](./stringexpressions.md), [x](./integerexpressions.md), [y](./integerexpressions.md), [पैमाना](./floatexpressions.md), [रेडियन](./floatexpressions.md), [अपारदर्शिता](./floatexpressions.md)

### विवरण

मेमोरी में रखी इमेज को ग्राफ़िक्स आउटपुट पर इस तरह बनाता है कि उसका केंद्र (*x*, *y*) पर हो, वैकल्पिक रूप से पैमाना बदलकर, घुमाकर और आंशिक रूप से पारदर्शी बनाकर। [ImageDraw](./imagedraw.md) के विपरीत (जो ऊपरी बाएँ कोने से रखता है और कुछ नहीं बदलता), यह तस्वीर को बिंदु पर केंद्रित करता है — स्प्राइट, डायल और बीच से घुमाई जाने वाली किसी भी चीज़ के लिए सुविधाजनक। सेव की गई इमेज नहीं बदलती।

- *पैमाना* — आकार का गुणक (1.0 = मूल आकार)। डिफ़ॉल्ट 1.0।
- *रेडियन* — केंद्र के चारों ओर घुमाव, रेडियन में (देखें [Radians](./radians.md))। डिफ़ॉल्ट 0।
- *अपारदर्शिता* — 0.0 (अदृश्य) से 1.0 (अपारदर्शी)। डिफ़ॉल्ट 1.0।

पैमाना बदले/घुमाए परिणाम की स्मूथिंग [ImageSmooth](./imagesmooth.md) के अनुसार होती है।

### उदाहरण

    a = imageload("wheel.png")
    for angle = 0 to 350 step 10
        clg
        imagecentered a, 150, 150, 1.0, radians(angle)
        refresh
        pause 0.05
    next angle

### यह भी देखें

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
