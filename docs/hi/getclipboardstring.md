---
title: "Getclipboardstring"
sidebar_label: "Getclipboardstring"
---

## GetClipboardString (फ़ंक्शन)

### प्रारूप

**GetClipboardString** ( )

[स्ट्रिंग](./stringexpressions.md) लौटाता है

### विवरण

सिस्टम क्लिपबोर्ड पर मौजूद स्ट्रिंग लौटाता है। क्लिपबोर्ड पर स्ट्रिंग न हो तो खाली स्ट्रिंग ’’ लौटाता है।

### उदाहरण

    a = GetClipboardString()
    print("the clipboard contains '"; a; "'")

### यह भी देखें

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### इतिहास

|         |                |
|---------|----------------|
| 2.0.0.8 | इस संस्करण में नया |
