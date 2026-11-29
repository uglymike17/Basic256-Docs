---
title: "Reset"
sidebar_label: "Reset"
---

## Reset (स्टेटमेंट)

### प्रारूप

**reset**\
**reset()**\
**reset**([खुली_फ़ाइल_संख्या](./integerexpressions.md))

### विवरण

एक खुली फ़ाइल को ख़ाली करता है। फ़ाइल में रखा सारा डेटा खो जाता है। फ़ाइल संख्या न दी जाए तो फ़ाइल संख्या शून्य (0) इस्तेमाल होती है।

सीरियल पोर्ट के लिए reset स्टेटमेंट लागू नहीं किया गया है।

### अनुमतियाँ

Reset जाँचा नहीं जाता। यह उस फ़ाइल को ख़ाली करता है जिसे [Open](./open.md) पहले ही खोल चुका है, और उस फ़ाइल
की अनुमति खोलते समय तय हो गई थी। देखें [फ़ाइल और फ़ोल्डर अनुमतियाँ](./filepermissions.md)।

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इतिहास

|         |                           |
|---------|---------------------------|
| 1.1.4.0 | सीरियल पोर्ट जोड़ा गया    |
