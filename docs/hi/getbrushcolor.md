---
title: "Getbrushcolor"
sidebar_label: "Getbrushcolor"
---

## GetBrushColor (फ़ंक्शन)

### प्रारूप

getbrushcolor\
getbrushcolor()

[rgb_व्यंजक](./rgb.md) लौटाता है

### विवरण

वर्तमान ड्रॉइंग ब्रश रंग (जो पिछली बार color स्टेटमेंट से सेट हुआ) का ARGB मान लौटाता है। ARGB का सूत्र ( (a \* 256 + r) \* 256 + g) \* 256 + b है, जहाँ अल्फ़ा, लाल, हरा और नीला 0 से 255 के बीच हैं। 128 या उससे अधिक अल्फ़ा वाला रंग, जिसमें हर ठोस रंग आता है, [Rgb](./rgb.md) की तरह ऋणात्मक संख्या के रूप में आता है, इसलिए मान सीधे [Color](./color.md) को वापस दिया जा सकता है। अगर ब्रश CLEAR पर सेट है तो 0 लौटता है। प्रोग्राम काले ब्रश, -16777216, से शुरू होता है।

### उदाहरण

    color red, blue
    print getbrushcolor

यह छापेगा:

    -16776961

### यह भी देखें

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Rgb](./rgb.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.9.28 | इस संस्करण में नया |
