---
title: "Count"
sidebar_label: "Count"
---

## Count (फ़ंक्शन)

### प्रारूप

**count** ( [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) , [खोजी_जाने_वाली_स्ट्रिंग_व्यंजक](./stringexpressions.md) )\
**count** ( [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) , [खोजी_जाने_वाली_स्ट्रिंग_व्यंजक](./stringexpressions.md) , [बूलियन_व्यंजक](./booleanexpressions.md))

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

बताता है कि स्ट्रिंग *needle* स्ट्रिंग *haystack* में कितनी बार आती है। आप एक वैकल्पिक तीसरा, बूलियन मान भी दे सकते हैं, ताकि खोज छोटे और बड़े अक्षरों को एक जैसा माने।

### उदाहरण

    print count("Hello", "lo")
    print count("Buffalo buffalo buffalo.","BUFFALO",true)

यह दिखाएगा:

    1
    3

### यह भी देखें

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.6.55 | इस संस्करण में नया |
