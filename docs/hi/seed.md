---
title: "Seed"
sidebar_label: "Seed"
---

## Seed (स्टेटमेंट)

### प्रारूप

**seed** [आरंभिक_मान](./numericexpressions.md)\
**seed** ( [आरंभिक_मान](./numericexpressions.md) )

### विवरण

यादृच्छिक संख्या जनरेटर [rand](./rand.md) को छद्म-यादृच्छिक संख्याओं का एक ख़ास क्रम शुरू करने के लिए आरंभ करता है।

यही स्टेटमेंट [noise](./noise.md) फ़ील्ड भी तय करता है, इसलिए seed करने वाले प्रोग्राम को हर रन में यादृच्छिक संख्याओं का वही क्रम और वही नॉइज़ परिदृश्य मिलता है। **seed** स्टेटमेंट के बिना दोनों हर रन में अलग होते हैं।

### यह भी देखें

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Noise](./noise.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### इतिहास

|            |                                  |
|------------|----------------------------------|
| 1.99.99.65 | इस संस्करण में नया               |
| 2.1.2      | नॉइज़ फ़ील्ड भी seed करता है     |
