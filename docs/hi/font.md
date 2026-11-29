---
title: "Font"
sidebar_label: "Font"
---

## Font (स्टेटमेंट)

### प्रारूप

font [फ़ॉन्ट_नाम](./stringexpressions.md), [पॉइंट_में_फ़ॉन्ट_आकार](./floatexpressions.md), [फ़ॉन्ट_मोटाई](./floatexpressions.md)\
font ( [फ़ॉन्ट_नाम](./stringexpressions.md), [पॉइंट_में_फ़ॉन्ट_आकार](./floatexpressions.md), [फ़ॉन्ट_मोटाई](./floatexpressions.md) )

### विवरण

text कमांड द्वारा इस्तेमाल होने वाले फ़ॉन्ट को [फ़ॉन्ट_नाम](./stringexpressions.md) पर सेट करता है। स्क्रीन पर फ़ॉन्ट का आकार पॉइंट (1/72 इंच) में तय होता है। तीसरा मान स्क्रीन पर टेक्स्ट बनाने में इस्तेमाल होने वाली रेखा की मोटाई (1 से 100) है। आम मोटाइयाँ: Light=25, Normal=50 और Bold=75।

|                                                  |
|--------------------------------------------------|
| ![Windows के आम फ़ॉन्ट](@site/static/img/wiki/commonwindowsfonts.png) |
| Windows के आम फ़ॉन्ट                             |

### उदाहरण

    color grey
    rect 0,0,graphwidth,graphheight
    color red
    font "Times New Roman",18,50
    text 10,100,"This is Times New Roman"
    color darkgreen
    font "Tahoma",28,100
    text 10,200,"This is BOLD!"

यह बनाता है:\
![fonttext.png](@site/static/img/wiki/en/fonttext.png)

### यह भी देखें

[Font](./font.md), [Text](./text.md), [TextHeight](./textheight.md), [TextWidth](./textwidth.md)

### इस संस्करण में नया

0.9.4
