---
title: "Ltrim"
sidebar_label: "Ltrim"
---

## LTrim (फ़ंक्शन)

### प्रारूप

**ltrim** ( [स्ट्रिंग_व्यंजक](./stringexpressions.md) )\
[स्ट्रिंग_व्यंजक](./stringexpressions.md) लौटाता है

### विवरण

**LTrim** फ़ंक्शन स्ट्रिंग के बाएँ सिरे से सभी व्हाइटस्पेस अक्षर हटाता है।\
[RTrim](./rtrim.md) स्ट्रिंग का दायाँ सिरा काटता है और [Trim](./trim.md) स्ट्रिंग की शुरुआत और अंत दोनों से सभी व्हाइटस्पेस अक्षर हटाता है।

### टिप्पणियाँ

व्हाइटस्पेस का अर्थ है ASCII अक्षर chr(9) - क्षैतिज टैब, chr(10) - नई पंक्ति, chr(11) - ऊर्ध्वाधर टैब, chr(12) - फ़ॉर्मफ़ीड, chr(13) - कैरिज रिटर्न, ’ ’ - स्पेस, और UNICODE के कई दूसरे अक्षर जैसे chr(0xA0) - नो-ब्रेक स्पेस, chr(0x2009) - पतला स्पेस, आदि।

### यह भी देखें

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### इतिहास

|            |                |
|------------|----------------|
| 1.99.99.20 | इस संस्करण में नया |
