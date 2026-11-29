---
title: "Instrx"
sidebar_label: "Instrx"
---

## Instrx (फ़ंक्शन)

### प्रारूप

**instrx** ( [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) , [रेगुलर_एक्सप्रेशन](./regularexpressions.md) )\
**instrx** ( [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) , [रेगुलर_एक्सप्रेशन](./regularexpressions.md) , [आरंभ_व्यंजक](./integerexpressions.md) )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

जाँचता है कि [रेगुलर_एक्सप्रेशन](./regularexpressions.md) से दर्शाया गया टेक्स्ट स्ट्रिंग [खोज_स्ट्रिंग_व्यंजक](./stringexpressions.md) में मौजूद है या नहीं। अगर है, तो यह फ़ंक्शन उस पहली जगह के आरंभिक अक्षर का सूचकांक लौटाता है जहाँ वह मिलता है। वरना 0 लौटाता है।

वैकल्पिक रूप से आप [आरंभ_व्यंजक](./integerexpressions.md) में खोज शुरू होने की जगह दे सकते हैं। आरंभ 1 या अधिक हो तो खोज शुरुआत से उस अक्षर से शुरू होती है। आरंभ \< 0 हो तो खोज अंत से n-वें अक्षर से शुरू होती है। खोज हमेशा आगे की ओर होती है।

### नोट

स्ट्रिंग के सूचकांक 1 से शुरू होते हैं।

### उदाहरण

    print instrx("HeLLo", "[Ll]o")
    print instrx("Hello, Kitti","[Ii]",10)

यह दिखाएगा:

    4
    12

### टिप्पणियाँ

**instrx** से जाँचा जा सकता है कि कोई स्ट्रिंग किसी रेगुलर एक्सप्रेशन से मेल खाती है या नहीं। नीचे के उदाहरण में isnumber फ़ंक्शन सत्य लौटाता है अगर दी गई स्ट्रिंग दशमलव संख्या के प्रारूप में है, वरना असत्य।

    function isnumber(s$)
       # संख्या हो तो सत्य, न हो तो असत्य लौटाएँ
       return instrx(s$,"^-?\d+\.?\d*$") <> 0
    end function

डिफ़ॉल्ट रूप से रेगुलर एक्सप्रेशन “लालची” (greedy) होते हैं। यह व्यवहार [RegexMinimal](./regexminimal.md) स्टेटमेंट से बदला जा सकता है।

### यह भी देखें

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### इतिहास

|            |                                        |
|------------|----------------------------------------|
| 0.9.6.56   | इस संस्करण में नया                     |
| 1.99.99.53 | आरंभ स्थिति \< 0 जोड़ी गई              |
