---
title: "Open"
sidebar_label: "Open"
---

## Open और Openb (स्टेटमेंट)

### प्रारूप

**open** [फ़ाइल_नाम](./stringexpressions.md)\
**open**([फ़ाइल_नाम](./stringexpressions.md))\
**open** [खुली_फ़ाइल_संख्या](./integerexpressions.md), [फ़ाइल_नाम](./stringexpressions.md)\
**open**([खुली_फ़ाइल_संख्या](./integerexpressions.md), [फ़ाइल_नाम](./stringexpressions.md))\
**openb** [फ़ाइल_नाम](./stringexpressions.md)\
**openb**([फ़ाइल_नाम](./stringexpressions.md))\
**openb** [खुली_फ़ाइल_संख्या](./integerexpressions.md), [फ़ाइल_नाम](./stringexpressions.md)\
**openb**([खुली_फ़ाइल_संख्या](./integerexpressions.md), [फ़ाइल_नाम](./stringexpressions.md))

### विवरण

पढ़ने और लिखने के लिए एक फ़ाइल खोलता है। [फ़ाइल_नाम](./stringexpressions.md) स्ट्रिंग के रूप में दिया जाता है, और पूरा या सापेक्ष पथ हो सकता है। फ़ाइल संख्या न दी जाए तो फ़ाइल संख्या शून्य (0) इस्तेमाल होती है।\
Openb फ़ाइल को “बाइनरी सुरक्षित” मोड में खोलता है। जिन फ़ाइलों में इनपुट/आउटपुट के लिए [Readbyte](./readbyte.md) और [Writebyte](./writebyte.md) स्टेटमेंट इस्तेमाल होते हैं, उनके लिए यह तरीका सुझाया जाता है।

### नोट

BASIC256 में एक साथ 8 तक फ़ाइलें खुली रह सकती हैं। फ़ाइलें 0 से 7 तक क्रमांकित होती हैं। किसी संख्या पर फ़ाइल खोलने पर, अगर उस संख्या पर पहले से कोई फ़ाइल खुली है, तो वह बंद हो जाती है।

### अनुमतियाँ

खोली जा रही फ़ाइल जाँची जाती है। प्रोग्राम के अपने फ़ोल्डर की, या उसके नीचे की, फ़ाइल बिना पूछे खुलती
है; कंप्यूटर पर कहीं और की फ़ाइल के लिए उपयोगकर्ता से अनुमति माँगी जाती है, और अनुमति न मिलने पर
स्टेटमेंट `ERROR_PERMISSION` के साथ विफल होता है। फ़ैसला यहीं और केवल एक बार होता है -- खुली फ़ाइल से
बाद में पढ़ने या उसमें लिखने वाले स्टेटमेंट फिर नहीं जाँचे जाते। [OpenFileDialog या SaveFileDialog](./opensavefiledialog.md)
से आया पथ उपयोगकर्ता ने चुना है और बिना और पूछे खुलता है। देखें [फ़ाइल और फ़ोल्डर अनुमतियाँ](./filepermissions.md)।

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इतिहास

|       |                                                |
|-------|------------------------------------------------|
| 0.9.? | बाइनरी फ़ाइलें खोलने के लिए openb जोड़ा गया    |
