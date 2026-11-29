---
title: "ImageHeight"
sidebar_label: "ImageHeight"
---

## ImageHeight (फ़ंक्शन)

### प्रारूप

**imageheight** ( [आंतरिक_इमेज_पहचानकर्ता](./stringexpressions.md))

[ऊँचाई](./integerexpressions.md) लौटाता है

### विवरण

मेमोरी में रखी इमेज की ऊँचाई लौटाता है।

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
