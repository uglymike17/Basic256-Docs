---
title: "ImageLoad"
sidebar_label: "ImageLoad"
---

## ImageLoad (फ़ंक्शन)

### प्रारूप

**imageload** ( [फ़ाइल_नाम](./stringexpressions.md))

[आंतरिक_इमेज_पहचानकर्ता](./stringexpressions.md) लौटाता है

### विवरण

एक इमेज फ़ाइल को मेमोरी में लोड करता है और दूसरे Image\* फ़ंक्शनों और स्टेटमेंटों के साथ इस्तेमाल के लिए एक पहचानकर्ता वाली स्ट्रिंग लौटाता है।

### उदाहरण

    # चुनी गई इमेज फ़ाइल का आकार दिखाता है (इमेज नहीं दिखाता)
    f = openfiledialog("","","Image Files (*.png *.jpg *.bmp)")
    a = imageload(f)
    print imagewidth(a), imageheight(a)

### यह भी देखें

[ImageAutoCrop](./imageautocrop.md), [ImageCentered](./imagecentered.md), [ImageCopy](./imagecopy.md), [ImageCrop](./imagecrop.md), [ImageDraw](./imagedraw.md), [ImageFlip](./imageflip.md), [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImagePixel](./imagepixel.md), [ImageResize](./imageresize.md), [ImageRotate](./imagerotate.md), [ImageSetPixel](./imagesetpixel.md), [ImageSmooth](./imagesmooth.md), [ImageTransformed](./imagetransformed.md), [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### इतिहास

|      |                |
|------|----------------|
| 1.99 | इस संस्करण में नया |
