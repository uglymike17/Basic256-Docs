---
title: "Seek"
sidebar_label: "Seek"
---

## Seek (स्टेटमेंट)

### प्रारूप

**seek** *स्थान*\
**seek** ( *स्थान* )\
**seek** [खुली_फ़ाइल_संख्या](./integerexpressions.md), *स्थान*\
**seek** ( [खुली_फ़ाइल_संख्या](./integerexpressions.md), *स्थान* )

### विवरण

खुली फ़ाइल में पढ़ने/लिखने की जगह को एक ख़ास स्थान (फ़ाइल की शुरुआत से बाइट में दूरी) पर ले जाता है। फ़ाइल संख्या न दी जाए तो फ़ाइल संख्या शून्य (0) इस्तेमाल होती है।

सीरियल पोर्ट के लिए seek स्टेटमेंट लागू नहीं किया गया है।

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इतिहास

|         |                           |
|---------|---------------------------|
| 0.9.4   | इस संस्करण में नया        |
| 1.1.4.0 | सीरियल पोर्ट जोड़ा गया    |
