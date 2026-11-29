---
title: "Isnumeric"
sidebar_label: "Isnumeric"
---

## IsNumeric (फ़ंक्शन)

### प्रारूप

**isnumeric** ( [व्यंजक](./expressions.md) )

[बूलियन_व्यंजक](./booleanexpressions.md) लौटाता है

### विवरण

IsNumeric फ़ंक्शन सत्य लौटाता है अगर व्यंजक पूर्णांक, दशमलव संख्या, या ऐसी स्ट्रिंग है जिसे सीधे संख्या में बदला जा सकता है। वरना असत्य लौटाता है।

ये संख्यात्मक स्ट्रिंगें मान्य हैं: “123”, “-345”, “234.234324”, “-34234.123”, “-2.567e7” और “6.7888E-8”।

संख्या के आसपास स्पेस वाली, हज़ार के विभाजक वाली, या किसी और अक्षर वाली स्ट्रिंग संख्यात्मक नहीं है: “ 42”, “1,500” और “12abc” सभी असत्य लौटाती हैं। खाली स्ट्रिंग भी संख्यात्मक नहीं है।

### उदाहरण

    print isnumeric("12")
    print isnumeric("1,5")
    print isnumeric(3.5)

यह दिखाएगा:

    1
    0
    1

### यह भी देखें

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### इतिहास

|            |                        |
|------------|------------------------|
| 1.99.99.20 | इस संस्करण में नया     |
| 2.3.2      | जहाँ दशमलव बिंदु आ सकता है वहाँ किसी दूसरे अक्षर वाली स्ट्रिंग, जैसे “1,5” या “1x5”, अब संख्यात्मक नहीं मानी जाती |
