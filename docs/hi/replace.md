---
title: "Replace"
sidebar_label: "Replace"
---

## Replace (फ़ंक्शन)

### प्रारूप

**replace** ( [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) , *पुरानी_स्ट्रिंग_व्यंजक* , *नई_स्ट्रिंग_व्यंजक* )\
**replace** ( [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) , *पुरानी_स्ट्रिंग_व्यंजक* , *नई_स्ट्रिंग_व्यंजक* , *अक्षर_आकार_अनदेखा*)

*स्ट्रिंग_मान* लौटाता है

### विवरण

एक नई स्ट्रिंग लौटाता है जिसमें स्ट्रिंग *haystack* में *पुरानी_स्ट्रिंग* की हर उपस्थिति *नई_स्ट्रिंग* से बदल दी गई है। आप एक वैकल्पिक बूलियन मान *अक्षर_आकार_अनदेखा* भी दे सकते हैं, ताकि खोज छोटे और बड़े अक्षरों को एक जैसा माने।

### उदाहरण

    a$ = "We all live in a yellow submarine, yellow submarine, yellow submarine."
    print Replace(a$,"yellow","blue")
    print Replace(a$, "we", "Beatles", true)

यह दिखाएगा:

    We all live in a blue submarine, blue submarine, blue submarine.
    Beatles all live in a yellow submarine, yellow submarine, yellow submarine.

### यह भी देखें

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.6.55 | इस संस्करण में नया |
