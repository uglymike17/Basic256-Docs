---
title: "Round"
sidebar_label: "Round"
---

## Round (फ़ंक्शन)

### प्रारूप

**round** ( [संख्यात्मक_व्यंजक](./numericexpressions.md) )\
**round** ( [संख्यात्मक_व्यंजक](./numericexpressions.md), [पूर्णांक_व्यंजक](./numericexpressions.md) )\

[संख्यात्मक_व्यंजक](./numericexpressions.md) लौटाता है

### विवरण

यह फ़ंक्शन एक दशमलव संख्या को पूर्णांकित (round) करता है। वैकल्पिक दूसरा आर्ग्युमेंट (एक पूर्णांक) बताता है कि कितने दशमलव स्थानों तक पूर्णांकित करना है।

### उदाहरण

    a = 3.1415926535
    print round(a)
    print round(a,1)
    print round(a,2)
    print round(a,3)
    print round(a,4)

    3.0
    3.1
    3.14
    3.142
    3.1416

### यह भी देखें

[Abs](./abs.md), [Acos](./acos.md), [Asin](./asin.md), [Atan](./atan.md), [Ceil](./ceil.md), [Cos](./cos.md), [Degrees](./degrees.md), [Exp](./exp.md), [Float](./float.md), [Floor](./floor.md), [Int](./int.md), [IsNumeric](./isnumeric.md), [Log](./log.md), [Log10](./log10.md), [Radians](./radians.md), [Rand](./rand.md), [Round](./round.md), [Seed](./seed.md), [Sin](./sin.md), [Sqr](./sqr.md), [Tan](./tan.md)

### इतिहास

|         |                |
|---------|----------------|
| 2.0.0.0 | इस संस्करण में नया |
