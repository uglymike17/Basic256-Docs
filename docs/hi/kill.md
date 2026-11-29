---
title: "Kill"
sidebar_label: "Kill"
---

## Kill (स्टेटमेंट)

### प्रारूप

**kill** [फ़ाइल_नाम](./stringexpressions.md)\
**kill** ( [फ़ाइल_नाम](./stringexpressions.md) )\

### विवरण

दी गई [फ़ाइल_नाम](./stringexpressions.md) वाली फ़ाइल को सिस्टम से मिटा देता है।

### अनुमतियाँ

मिटाई जा रही फ़ाइल जाँची जाती है। प्रोग्राम के अपने फ़ोल्डर की, या उसके नीचे की, फ़ाइल बिना पूछे मिट
जाती है; कंप्यूटर पर कहीं और की फ़ाइल के लिए उपयोगकर्ता से अनुमति माँगी जाती है, और अनुमति न मिलने
पर स्टेटमेंट `ERROR_PERMISSION` के साथ विफल होता है। देखें [फ़ाइल और फ़ोल्डर अनुमतियाँ](./filepermissions.md)।

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इतिहास
