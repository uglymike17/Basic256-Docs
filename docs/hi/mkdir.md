---
title: "Mkdir"
sidebar_label: "Mkdir"
---

## MkDir (स्टेटमेंट)

### प्रारूप

**mkdir** [स्ट्रिंग_व्यंजक](./stringexpressions.md)\
**mkdir** ( [स्ट्रिंग_व्यंजक](./stringexpressions.md) )

### विवरण

वर्तमान कार्य निर्देशिका में एक निर्देशिका/फ़ोल्डर बनाता है। अगर निर्देशिका पहले से मौजूद है तो कोई त्रुटि नहीं दिखती।

### अनुमतियाँ

बनाया जा रहा फ़ोल्डर जाँचा जाता है। प्रोग्राम के अपने फ़ोल्डर के अंदर का फ़ोल्डर बिना पूछे बनता है;
कंप्यूटर पर कहीं और का फ़ोल्डर उपयोगकर्ता से अनुमति माँगता है, और अनुमति न मिलने पर स्टेटमेंट
`ERROR_PERMISSION` के साथ विफल होता है। देखें [फ़ाइल और फ़ोल्डर अनुमतियाँ](./filepermissions.md)।

फ़ोल्डर फिर से हटाने के लिए इसके जोड़ का कोई `rmdir` स्टेटमेंट नहीं है; [System](./system.md) इस्तेमाल करें।

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इतिहास

|          |                |
|----------|----------------|
| 2.0.0.12 | इस संस्करण में नया |
