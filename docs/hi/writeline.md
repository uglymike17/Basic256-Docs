---
title: "Writeline"
sidebar_label: "Writeline"
---

## Writeline (स्टेटमेंट)

### प्रारूप

**writeline** [स्ट्रिंग_व्यंजक](./stringexpressions.md)\
**writeline** ( [स्ट्रिंग_व्यंजक](./stringexpressions.md) )\
**writeline** [खुली_फ़ाइल_संख्या](./integerexpressions.md), [स्ट्रिंग_व्यंजक](./stringexpressions.md)\
**writeline** ( [खुली_फ़ाइल_संख्या](./integerexpressions.md), [स्ट्रिंग_व्यंजक](./stringexpressions.md) )

### विवरण

[स्ट्रिंग_व्यंजक](./stringexpressions.md) और उसके बाद एक पंक्ति-अंत किसी खुली फ़ाइल में, फ़ाइल पॉइंटर की जगह पर लिखता है, और पॉइंटर को लिखी चीज़ के ठीक बाद ले जाता है। अगर फ़ाइल नंबर नहीं दिया गया तो फ़ाइल नंबर शून्य (0) इस्तेमाल होगा।

[Open](./open.md) फ़ाइल पॉइंटर को फ़ाइल के शुरू में रखता है, इसलिए पहले से टेक्स्ट वाली फ़ाइल में लिखना उसे शुरू से ओवरराइट करता है। पहले से मौजूद टेक्स्ट के बाद पंक्तियाँ जोड़ने के लिए पहले **seek size** से पॉइंटर को अंत पर ले जाएँ (देखें [Seek](./seek.md) और [Size](./size.md))। पुराना टेक्स्ट फेंककर फिर से शुरू करने के लिए [Reset](./reset.md) इस्तेमाल करें।

[Open](./open.md) से खोली गई फ़ाइल में पंक्ति-अंत वही होता है जो ऑपरेटिंग सिस्टम इस्तेमाल करता है: Windows पर यह दो अक्षर हैं, कैरिज रिटर्न और लाइन फ़ीड, बाकी जगह एक अकेला लाइन फ़ीड।

### उदाहरण

    open "list.txt"
    reset
    writeline "apples"
    writeline "bread"
    close

    open "list.txt"
    # इस seek के बिना writeline "apples" के ऊपर लिख देता
    seek size
    writeline "cheese"
    seek 0
    while not eof
       print rtrim(readline)
    end while
    close

यह छापेगा:

    apples
    bread
    cheese

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इतिहास

|       |                |
|-------|----------------|
| 0.9.4 | इस संस्करण में नया |
