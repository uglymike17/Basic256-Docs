---
title: "Replacex"
sidebar_label: "Replacex"
---

## Replacex (फ़ंक्शन)

### प्रारूप

**replacex** ( [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) , [रेगुलर_एक्सप्रेशन](./regularexpressions.md) , [स्ट्रिंग_व्यंजक](./stringexpressions.md) )

[स्ट्रिंग_व्यंजक](./stringexpressions.md) लौटाता है

### विवरण

एक नई स्ट्रिंग लौटाता है जिसमें स्ट्रिंग [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) में [रेगुलर_एक्सप्रेशन](./regularexpressions.md) से मेल खाने वाली हर छोटी स्ट्रिंग [स्ट्रिंग_व्यंजक](./stringexpressions.md) से बदल दी गई है।

### उदाहरण

    a$ = "Ouvi bossa e saí da fossa"
    print Replacex(a$,"bossa","sopa")
    print Replacex(a$, "[bf]ossa", "sopa")

यह दिखाएगा:

    Ouvi sopa e saí da fossa
    Ouvi sopa e saí da sopa

### टिप्पणियाँ

डिफ़ॉल्ट रूप से रेगुलर एक्सप्रेशन “लालची” (greedy) होते हैं। यह व्यवहार [RegexMinimal](./regexminimal.md) स्टेटमेंट से बदला जा सकता है।

### यह भी देखें

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.6.56 | इस संस्करण में नया |
