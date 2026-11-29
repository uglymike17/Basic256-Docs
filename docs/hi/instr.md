---
title: "Instr"
sidebar_label: "Instr"
---

## Instr (फ़ंक्शन)

### प्रारूप

**instr** ( [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) , [खोजी_जाने_वाली_स्ट्रिंग_व्यंजक](./stringexpressions.md) )\
**instr** ( [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) , [खोजी_जाने_वाली_स्ट्रिंग_व्यंजक](./stringexpressions.md) , [आरंभ_व्यंजक](./integerexpressions.md) )\
**instr** ( [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) , [खोजी_जाने_वाली_स्ट्रिंग_व्यंजक](./stringexpressions.md) , [आरंभ_व्यंजक](./integerexpressions.md) , [बूलियन_व्यंजक](./booleanexpressions.md))\
[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

जाँचता है कि स्ट्रिंग [खोजी_जाने_वाली_स्ट्रिंग_व्यंजक](./stringexpressions.md) स्ट्रिंग [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) में मौजूद है या नहीं। अगर है, तो यह फ़ंक्शन उस पहली जगह के आरंभिक अक्षर का सूचकांक लौटाता है जहाँ वह मिलती है। वरना 0 लौटाता है।

वैकल्पिक रूप से आप [आरंभ_व्यंजक](./integerexpressions.md) में खोज शुरू होने की जगह दे सकते हैं। आरंभ 1 या अधिक हो तो खोज शुरुआत से उस अक्षर से शुरू होती है। आरंभ \< 0 हो तो खोज अंत से n-वें अक्षर से शुरू होती है। खोज हमेशा आगे की ओर होती है।

एक वैकल्पिक [बूलियन_व्यंजक](./booleanexpressions.md) देकर खोज को छोटे और बड़े अक्षरों को एक जैसा मानने को कहा जा सकता है।

### नोट

स्ट्रिंग के सूचकांक 1 से शुरू होते हैं।

### उदाहरण

    print instr("Hello", "lo")
    print instr("101,222,333",",",5)

यह दिखाएगा:

    4
    8

### यह भी देखें

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### इतिहास

|            |                                        |
|------------|----------------------------------------|
| 0.9.6.55   | इस संस्करण में नया                     |
| 1.99.99.53 | आरंभ स्थिति \< 0 जोड़ी गई              |
