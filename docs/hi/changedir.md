---
title: "Changedir"
sidebar_label: "Changedir"
---

## Changedir (स्टेटमेंट)

### प्रारूप

**changedir** [स्ट्रिंग_व्यंजक](./stringexpressions.md)\
**changedir** ( [स्ट्रिंग_व्यंजक](./stringexpressions.md) )

### विवरण

वर्तमान कार्य निर्देशिका (working directory) को [व्यंजक](./expressions.md) में दिए गए पथ पर बदलता है। सभी सिस्टमों पर (Windows समेत) पूरे पथ में फ़ोल्डरों को अलग करने के लिए फ़ॉरवर्ड स्लैश (/) का इस्तेमाल होता है।

### अनुमतियाँ

Changedir खुद जाँचा नहीं जाता, और यह प्रोग्राम को इस्तेमाल की अनुमति वाली जगह को **नहीं** बढ़ाता।
प्रोग्राम जिस फ़ोल्डर में पढ़-लिख सकता है वह प्रोग्राम शुरू होते समय तय होता है और कार्य निर्देशिका
के साथ नहीं बदलता। प्रोग्राम के अपने फ़ोल्डर से बाहर `changedir` करने के बाद, सादा फ़ाइल नाम नई
कार्य निर्देशिका में खोजा जाएगा, और उसे इस्तेमाल करने पर प्रोग्राम के फ़ोल्डर के बाहर की किसी भी
दूसरी फ़ाइल की तरह उपयोगकर्ता से अनुमति माँगी जाएगी। देखें [फ़ाइल और फ़ोल्डर अनुमतियाँ](./filepermissions.md)।

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इतिहास

|        |                |
|--------|----------------|
| 0.9.6r | इस संस्करण में नया |
