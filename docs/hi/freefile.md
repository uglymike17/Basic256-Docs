---
title: "Freefile"
sidebar_label: "Freefile"
---

## Freefile (फ़ंक्शन)

### प्रारूप

**freefile**\
**freefile** ( )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

BASIC256 में एक साथ कई फ़ाइलें खोली जा सकती हैं। **freefile** फ़ंक्शन एक खाली [खुली_फ़ाइल_संख्या](./integerexpressions.md) लौटाता है जिसे आप अगले [Open](./open.md) या [Openb](./open.md) में इस्तेमाल कर सकते हैं। फ़ाइल बंद होने पर **freefile** वह [खुली_फ़ाइल_संख्या](./integerexpressions.md) उपलब्ध संख्याओं की सूची में लौटा देता है और उसे फिर से दे सकता है।

### उदाहरण

    # एक बाइनरी फ़ाइल को दूसरी में कॉपी करें
    k = 0
    source = freefile
    openb source,"file.pdf"
    dest = freefile
    openb dest,"file_copy.pdf"
    reset dest
    while not eof(source)
       writebyte dest, readbyte(source)
       k++
    end while
    close dest
    close source
    print k + " bytes copied."

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.9.17 | इस संस्करण में नया |
