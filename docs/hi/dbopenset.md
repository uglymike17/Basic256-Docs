---
title: "Dbopenset"
sidebar_label: "Dbopenset"
---

## DBOpenset (स्टेटमेंट)

### प्रारूप

**dbopenset** [sql_स्टेटमेंट](./stringexpressions.md)\
**dbopenset** ( [sql_स्टेटमेंट](./stringexpressions.md) )\
**dbopenset** [डेटाबेस_संख्या](./integerexpressions.md) , [sql_स्टेटमेंट](./stringexpressions.md)\
**dbopenset** ( [डेटाबेस_संख्या](./integerexpressions.md) , [sql_स्टेटमेंट](./stringexpressions.md) )\
**dbopenset** [डेटाबेस_संख्या](./integerexpressions.md) , [रिकॉर्डसेट_संख्या](./integerexpressions.md) , [sql_स्टेटमेंट](./stringexpressions.md)\
**dbopenset** ( [डेटाबेस_संख्या](./integerexpressions.md) , [रिकॉर्डसेट_संख्या](./integerexpressions.md) , [sql_स्टेटमेंट](./stringexpressions.md) )\

### विवरण

एक SQL स्टेटमेंट चलाता है और एक रिकॉर्ड सेट बनाता है, ताकि प्रोग्राम परिणामों पर लूप चलाकर उनका इस्तेमाल कर सके।

### उदाहरण

उपयोग का उदाहरण [DBOpen](./dbopen.md) पृष्ठ पर देखें।

### अनुमतियाँ

स्टेटमेंट ठीक [DbExecute](./dbexecute.md) की तरह जाँचा जाता है: `ATTACH DATABASE` और `VACUUM INTO`
एक फ़ाइल का नाम लेते हैं, और वह फ़ाइल किसी भी दूसरी फ़ाइल जैसी ही अनुमति के अधीन है। देखें
[फ़ाइल और फ़ोल्डर अनुमतियाँ](./filepermissions.md)।

### यह भी देखें

*(देखें [अनुक्रमणिका](./start.md)।)*

### बाहरी लिंक

डेटाबेस के बारे में सामान्य और SQLite के बारे में विशेष जानकारी [SQLite होम पेज](http://sqlite.org) और [विकिपीडिया पर SQL](http://en.wikipedia.org/wiki/SQL) पर मिल सकती है।

### इतिहास

|          |                                          |
|----------|------------------------------------------|
| 0.9.6y   | इस संस्करण में नया                       |
| 0.9.9.19 | 8 डेटाबेस कनेक्शनों की सुविधा जोड़ी गई   |
