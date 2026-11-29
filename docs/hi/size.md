---
title: "Size"
sidebar_label: "Size"
---

## Size (फ़ंक्शन)

### प्रारूप

**size**\
**size ( )**\
**size** ( [खुली_फ़ाइल_संख्या](./integerexpressions.md) )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

खुली फ़ाइल की लंबाई बाइट में लौटाता है। फ़ाइल संख्या न दी जाए तो फ़ाइल संख्या शून्य (0) इस्तेमाल होती है।

सीरियल पोर्ट के लिए size उन बाइटों की संख्या लौटाता है जो प्राप्त हो चुके हैं पर पढ़े नहीं गए। इससे आ रहे डेटा के लिए ऐरे का आकार तय किया जा सकता है, या यह पक्का किया जा सकता है कि तय संख्या में बाइट आ चुके हैं।

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इतिहास

|         |                           |
|---------|---------------------------|
| 0.9.4   | इस संस्करण में नया        |
| 1.1.4.0 | सीरियल पोर्ट जोड़ा गया    |
