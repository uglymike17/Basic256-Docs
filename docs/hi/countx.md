---
title: "Countx"
sidebar_label: "Countx"
---

## Countx (फ़ंक्शन)

### प्रारूप

**countx** ( [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) , [रेगुलर_एक्सप्रेशन](./regularexpressions.md) )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

बताता है कि रेगुलर एक्सप्रेशन *regex* स्ट्रिंग *haystack* में कितनी बार मिलता है।

### उदाहरण

    print countx("Hello", "[hH]")
    print countx("Buffalo buffalo buffalo.","[Bb]uffalo")

यह दिखाएगा:

    1
    3

### टिप्पणियाँ

डिफ़ॉल्ट रूप से रेगुलर एक्सप्रेशन “लालची” (greedy) होते हैं। यह व्यवहार [RegexMinimal](./regexminimal.md) स्टेटमेंट से बदला जा सकता है।

### यह भी देखें

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.6.56 | इस संस्करण में नया |
