---
title: "Setclipboardstring"
sidebar_label: "Setclipboardstring"
---

## SetClipboardString (स्टेटमेंट)

### प्रारूप

**SetClipboardString** ( [स्ट्रिंग](./stringexpressions.md) )

### विवरण

स्ट्रिंग को सिस्टम क्लिपबोर्ड पर कॉपी करता है।

### उदाहरण

    password = "kjjhJHK678."
    setclipboardstring password
    print "paste password now"
    pause 10
    setclipboardstring ""
    print "clipboard cleared"

### यह भी देखें

[GetClipboardImage](./getclipboardimage.md), [GetClipboardString](./getclipboardstring.md), [SetClipboardImage](./setclipboardimage.md), [SetClipboardString](./setclipboardstring.md)

### इतिहास

|         |                |
|---------|----------------|
| 2.0.0.8 | इस संस्करण में नया |
