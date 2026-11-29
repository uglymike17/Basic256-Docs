---
title: "Eof"
sidebar_label: "Eof"
---

## Eof (फ़ंक्शन)

### प्रारूप

eof\
eof()\
eof([खुली_फ़ाइल_संख्या](./integerexpressions.md))

[बूलियन_व्यंजक](./booleanexpressions.md) लौटाता है

### विवरण

एक बाइनरी संकेत (सत्य/असत्य) लौटाता है जो बताता है कि हम फ़ाइल के अंत (End Of File, EOF) तक पढ़ चुके हैं या नहीं। फ़ाइल संख्या न दी जाए तो फ़ाइल संख्या शून्य (0) इस्तेमाल होती है।

अगर खुली फ़ाइल संख्या एक सीरियल पोर्ट है ([OpenSerial](./openserial.md) से खुला), तो प्राप्त करने के लिए डेटा बाकी होने पर EOF सत्य लौटाता है। EOF बताता है कि हम डेटा के अंत पर हैं, पर इस प्रकार के स्रोत से नया डेटा कभी भी आ सकता है। यह व्यवहार फ़ाइल से अलग है।

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इतिहास

|         |                                |
|---------|--------------------------------|
| 0.9.4   | इस संस्करण में नया             |
| 1.1.4.0 | सीरियल पोर्ट का तर्क जोड़ा गया |
