---
title: "Tan"
sidebar_label: "Tan"
---

## Tan (फ़ंक्शन)

### प्रारूप

**tan** ( [संख्यात्मक_व्यंजक](./numericexpressions.md) )

[दशमलव_व्यंजक](./floatexpressions.md) लौटाता है

### विवरण

रेडियन में दिए कोण का टैन्जेंट निकालता है।

### नोट

tan फ़ंक्शन बिल्कुल सटीक परिणाम नहीं देता।

### उदाहरण

    clg
    color black
    # ग्राफ़िक्स आउटपुट के आर-पार एक रेखा खींचें
    line 0,150,300,150
    # कहाँ से शुरू करें
    lastx = 0
    lasty = tan(0) * 50 + 150
    # अब रेखा के साथ आगे बढ़ते हुए बनाएँ
    for x = 0 to 300 step 5
       angle = x / 300 * 2 * pi
       y = tan(angle) * 50 + 150
       line lastx, lasty, x, y
       lastx = x
       lasty = y
    next x

यह बनाता है:
![](@site/static/img/wiki/en/tan.jpg)

### यह भी देखें

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)
