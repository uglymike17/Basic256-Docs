---
title: "Zfill"
sidebar_label: "Zfill"
---

## zfill (फ़ंक्शन)

### प्रारूप

**zfill** ( [स्ट्रिंग_व्यंजक](./stringexpressions.md), [लंबाई_व्यंजक](./integerexpressions.md))

[स्ट्रिंग_व्यंजक](./stringexpressions.md) लौटाता है

### विवरण

कम से कम [लंबाई_व्यंजक](./integerexpressions.md) अक्षरों की दाएँ-संरेखित स्ट्रिंग लौटाता है, बाईं ओर शून्य जोड़कर। संख्या पहले स्ट्रिंग में बदली जाती है, और जो स्ट्रिंग पहले से लंबी है वह जैसी है वैसी लौटाई जाती है। ऋण चिह्न को किसी भी दूसरे अक्षर की तरह माना जाता है, इसलिए zfill(-5, 4) "00-5" है। यह **rjust** ( [स्ट्रिंग_व्यंजक](./stringexpressions.md), [लंबाई_व्यंजक](./integerexpressions.md), “0”) के समतुल्य है।

### उदाहरण

    print zfill(7, 3)
    print zfill("42", 5)
    print zfill(12345, 3)

यह दिखाएगा:

    007
    00042
    12345

### यह भी देखें

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### इतिहास

|       |                |
|-------|----------------|
| 2.0.0 | इस संस्करण में नया |
