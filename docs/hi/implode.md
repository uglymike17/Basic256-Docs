---
title: "Implode"
sidebar_label: "Implode"
---

## Implode (फ़ंक्शन)

### प्रारूप

**implode** ( [चर\[](./arrays.md)\] )\
**implode** ( [चर\[](./arrays.md)\] , [विभाजक_व्यंजक](./stringexpressions.md) )\
**implode** ( [चर\[](./arrays.md)\] , [पंक्ति_विभाजक_व्यंजक](./stringexpressions.md), [स्तंभ_विभाजक_व्यंजक](./stringexpressions.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) , [विभाजक_व्यंजक](./stringexpressions.md) )\
**implode** ( [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) , [पंक्ति_विभाजक_व्यंजक](./stringexpressions.md), [स्तंभ_विभाजक_व्यंजक](./stringexpressions.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) , [विभाजक_व्यंजक](./stringexpressions.md) )\
**implode** ( [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) , [पंक्ति_विभाजक_व्यंजक](./stringexpressions.md), [स्तंभ_विभाजक_व्यंजक](./stringexpressions.md) )\
[स्ट्रिंग_व्यंजक](./stringexpressions.md) लौटाता है

### विवरण

ऐरे के तत्वों को जोड़कर एक स्ट्रिंग बनाता है, वैकल्पिक रूप से तत्वों के बीच [विभाजक_व्यंजक](./stringexpressions.md) रखते हुए। काम के हिसाब से यह [Explode](./explode.md) फ़ंक्शन का उलटा है।

### उदाहरण

    dim a$(1)
    dim b(1)
    a$ = Explode("How now brown cow"," ")
    print implode(a$[],"-")
    print implode(a$[])
    b = Explode("1,2,3.33,4.44,5.55",",")
    print implode(b[],", ")
    print implode(b[])

यह दिखाएगा:

    How-now-brown-cow
    Hownowbrowncow
    1, 2, 3.33, 4.44, 5.55
    123.334.445.55

### यह भी देखें

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### इतिहास

|            |                                                        |
|------------|--------------------------------------------------------|
| 0.9.6.57   | इस संस्करण में नया                                     |
| 1.99.99.55 | आयाम-वार विभाजक और सूची समर्थन जोड़ा गया               |
| 1.99.99.72 | ऐरे चर देते समय ज़रूरी \[\] जोड़ा गया                  |
