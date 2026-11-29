---
title: "Write"
sidebar_label: "Write"
---

## Write (स्टेटमेंट)

### प्रारूप

**write** [स्ट्रिंग_व्यंजक](./stringexpressions.md)\
**write** ( [स्ट्रिंग_व्यंजक](./stringexpressions.md) )\
**write** [खुली_फ़ाइल_संख्या](./integerexpressions.md), [स्ट्रिंग_व्यंजक](./stringexpressions.md)\
**write** ( [खुली_फ़ाइल_संख्या](./integerexpressions.md), [स्ट्रिंग_व्यंजक](./stringexpressions.md) )

### विवरण

[स्ट्रिंग_व्यंजक](./stringexpressions.md) को किसी खुली फ़ाइल में, फ़ाइल पॉइंटर की जगह पर लिखता है, और पॉइंटर को लिखी चीज़ के ठीक बाद ले जाता है। कोई पंक्ति-अंत और कोई स्पेस नहीं जोड़ा जाता, इसलिए अगला **write** उसी पंक्ति पर जारी रहता है; पंक्ति ख़त्म करने के लिए [Writeline](./writeline.md) इस्तेमाल करें। अगर फ़ाइल नंबर नहीं दिया गया तो फ़ाइल नंबर शून्य (0) इस्तेमाल होगा।

[Open](./open.md) फ़ाइल पॉइंटर को फ़ाइल के शुरू में रखता है, इसलिए पहले से टेक्स्ट वाली फ़ाइल में लिखना उसे शुरू से ओवरराइट करता है। अंत में जोड़ने के लिए पहले **seek size** इस्तेमाल करें (देखें [Seek](./seek.md) और [Size](./size.md)), या फ़ाइल खाली करने के लिए [Reset](./reset.md)।

### उदाहरण

    open "scores.txt"
    reset
    write "Ann 18 "
    write "Bob 25"
    seek 0
    print readline
    close

यह छापेगा:

    Ann 18 Bob 25

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इतिहास

|     |     |
|-----|-----|
|     |     |
