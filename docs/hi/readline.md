---
title: "Readline"
sidebar_label: "Readline"
---

## Readline (फ़ंक्शन)

### प्रारूप

**readline**\
**readline** ( )\
**readline** ( [खुली_फ़ाइल_संख्या](./integerexpressions.md) )

[स्ट्रिंग_व्यंजक](./stringexpressions.md) लौटाता है

### विवरण

खुली फ़ाइल से अगली पंक्ति पढ़कर लौटाता है, **उसे ख़त्म करने वाले पंक्ति-अंत समेत**। फ़ाइल के अंत पर यह खाली स्ट्रिंग लौटाता है; सब कुछ पढ़ लिया गया है यह जानने के लिए [Eof](./eof.md) इस्तेमाल करें। फ़ाइल संख्या न दी जाए तो फ़ाइल संख्या शून्य (0) इस्तेमाल होती है।

[Open](./open.md) से खुली फ़ाइल में पंक्ति-अंत एक अकेले लाइन फ़ीड, chr(10), के रूप में लौटता है, फ़ाइल चाहे कोई भी पंक्ति-अंत इस्तेमाल करे। [Openb](./open.md) से खुली फ़ाइल पंक्ति-अंत ठीक वैसा लौटाती है जैसा रखा गया है, इसलिए Windows फ़ाइल की पंक्ति chr(13) + chr(10) पर ख़त्म होती है। अगर फ़ाइल पंक्ति-अंत पर ख़त्म नहीं होती, तो उसकी आख़िरी पंक्ति में पंक्ति-अंत नहीं होता।

पंक्ति को जैसी है वैसी छापने पर उसके बाद एक ख़ाली पंक्ति दिखती है। केवल टेक्स्ट पाने के लिए पंक्ति-अंत [Rtrim](./rtrim.md) से हटाएँ, जो पंक्ति के अंत के स्पेस भी हटा देता है, या [Replace](./replace.md) से।

### उदाहरण

    open "lines.txt"
    reset
    writeline "one"
    write "two"
    seek 0
    a = readline
    b = readline
    print length(a) + " " + asc(right(a, 1)) + " " + length(b)
    print "[" + rtrim(a) + "]"
    close

यह छापेगा:

    4 10 3
    [one]

पहली पंक्ति "one" और उसका पंक्ति-अंत है, चार अक्षर; दूसरी में पंक्ति-अंत नहीं है क्योंकि फ़ाइल उस पर ख़त्म नहीं होती।

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इतिहास

|     |     |
|-----|-----|
|     |     |
