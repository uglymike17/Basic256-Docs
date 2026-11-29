---
title: "Right"
sidebar_label: "Right"
---

## Right (फ़ंक्शन)

### प्रारूप

**right**( [स्ट्रिंग_व्यंजक](./stringexpressions.md), [लंबाई_व्यंजक](./integerexpressions.md))

[स्ट्रिंग_व्यंजक](./stringexpressions.md) लौटाता है

### विवरण

अगर लंबाई शून्य या उससे अधिक है, तो दी गई [स्ट्रिंग_व्यंजक](./stringexpressions.md) का एक हिस्सा लौटाता है, जो दाईं ओर के पहले अक्षर से शुरू होकर [लंबाई_व्यंजक](./integerexpressions.md) अक्षरों तक जाता है। अगर लंबाई शून्य से कम है, तो स्ट्रिंग के दाईं ओर से [लंबाई_व्यंजक](./integerexpressions.md) अक्षर हटा देता है।

### उदाहरण

    print right("Hello", 2)
    print right("Hello", -2)

यह दिखाएगा:

    lo
    Hel

### यह भी देखें

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### इतिहास

|            |                              |
|------------|------------------------------|
| 0.9.5b     | इस संस्करण में नया           |
| 1.99.99.53 | लंबाई \< 0 जोड़ी गई          |
