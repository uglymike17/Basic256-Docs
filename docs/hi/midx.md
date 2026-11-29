---
title: "Midx"
sidebar_label: "Midx"
---

## MidX (फ़ंक्शन)

### प्रारूप

**midx** ( [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) , [रेगुलर_एक्सप्रेशन](./regularexpressions.md) )\
**midx** ( [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) , [रेगुलर_एक्सप्रेशन](./regularexpressions.md) , [आरंभ_व्यंजक](./integerexpressions.md) )

[स्ट्रिंग_व्यंजक](./stringexpressions.md) लौटाता है

### विवरण

रेगुलर एक्सप्रेशन से मेल खाने वाली पहली छोटी स्ट्रिंग लौटाता है। अगर एक्सप्रेशन किसी से मेल न खाए तो खाली स्ट्रिंग “” लौटती है। आप [आरंभ_व्यंजक](./integerexpressions.md) में खोज शुरू होने की वैकल्पिक जगह भी दे सकते हैं।

### नोट

स्ट्रिंग के सूचकांक 1 से शुरू होते हैं।

### उदाहरण

    print midx("HeLLo", "[Ll]o")
    print midx("Hello, Kitti","[Ii]",10)

यह दिखाएगा:

    Lo
    i

### टिप्पणियाँ

डिफ़ॉल्ट रूप से रेगुलर एक्सप्रेशन “लालची” (greedy) होते हैं। यह व्यवहार [RegexMinimal](./regexminimal.md) स्टेटमेंट से बदला जा सकता है।

### यह भी देखें

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### इतिहास

|            |                              |
|------------|------------------------------|
| 1.1.2.7    | इस संस्करण में नया           |
| 1.99.99.53 | आरंभ स्थिति \< 0 जोड़ी गई    |
