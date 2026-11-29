---
title: "Getclipboardimage"
sidebar_label: "Getclipboardimage"
---

## GetClipboardImage (फ़ंक्शन)

### प्रारूप

**GetClipboardImage** ( )

[आंतरिक_इमेज_पहचानकर्ता](./stringexpressions.md) लौटाता है

### विवरण

सिस्टम क्लिपबोर्ड पर मौजूद इमेज डेटा लेकर मेमोरी में एक नई इमेज बनाता है। दूसरे Image\* फ़ंक्शनों और स्टेटमेंटों के साथ इस्तेमाल के लिए एक पहचानकर्ता वाली स्ट्रिंग लौटाता है।

### उदाहरण

    clg
    color blue
    rect 10,10,10,10

    a = imagecopy(0,0,100,100)
    setclipboardimage a

    clg

    b = getclipboardimage
    imagedraw b, 0,0
    imagedraw b, 100,100

### यह भी देखें

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)
ImageAutoCrop, ImageCentered, [ImageCopy](./imagecopy.md), ImageCrop, [ImageDraw](./imagedraw.md), ImageFlip, [ImageHeight](./imageheight.md), [ImageLoad](./imageload.md), ImageNew, ImagePixel, [ImageResize](./imageresize.md), ImageRotate, ImageSetPixel, ImageSmooth, ImageTransformed, [ImageWidth](./imagewidth.md), [Unload](./unload.md)

### इतिहास

|         |                |
|---------|----------------|
| 2.0.0.8 | इस संस्करण में नया |
