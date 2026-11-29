---
title: "Dbnull"
sidebar_label: "Dbnull"
---

## DBNull (फ़ंक्शन)

### प्रारूप

**dbnull** ( [संख्यात्मक_व्यंजक](./numericexpressions.md) )\
**dbnull** ( [डेटाबेस_संख्या](./integerexpressions.md) , [संख्यात्मक_व्यंजक](./numericexpressions.md) )\
**dbnull** ( [डेटाबेस_संख्या](./integerexpressions.md) , [रिकॉर्डसेट_संख्या](./integerexpressions.md) , [संख्यात्मक_व्यंजक](./numericexpressions.md) )\
**dbnull** ( [स्ट्रिंग_व्यंजक](./stringexpressions.md) )\
**dbnull** ( [डेटाबेस_संख्या](./integerexpressions.md) , [स्ट्रिंग_व्यंजक](./stringexpressions.md) )\
**dbnull** ( [डेटाबेस_संख्या](./integerexpressions.md) , [रिकॉर्डसेट_संख्या](./integerexpressions.md) , [स्ट्रिंग_व्यंजक](./stringexpressions.md) )\
[बूलियन_व्यंजक](./booleanexpressions.md) लौटाता है

### विवरण

अगर खुले रिकॉर्डसेट की वर्तमान पंक्ति का दिया गया स्तंभ (संख्या या नाम से) NULL है तो [सत्य](./booleanexpressions.md) लौटाता है। फ़ील्ड में कोई मान हो तो [असत्य](./booleanexpressions.md) लौटाता है।

### उदाहरण

उपयोग का उदाहरण [DBOpen](./dbopen.md) पृष्ठ पर देखें।

### यह भी देखें

*(देखें [अनुक्रमणिका](./start.md)।)*

### बाहरी लिंक

डेटाबेस के बारे में सामान्य और SQLite के बारे में विशेष जानकारी [SQLite होम पेज](http://sqlite.org) और [विकिपीडिया पर SQL](http://en.wikipedia.org/wiki/SQL) पर मिल सकती है।

### इतिहास

|          |                |
|----------|----------------|
| 0.9.9.23 | इस संस्करण में नया |
