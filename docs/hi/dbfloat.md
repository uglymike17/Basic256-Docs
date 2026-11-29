---
title: "Dbfloat"
sidebar_label: "Dbfloat"
---

## DBFloat (फ़ंक्शन)

### प्रारूप

**dbfloat** ( [संख्यात्मक_व्यंजक](./numericexpressions.md) )\
**dbfloat** ( [डेटाबेस_संख्या](./integerexpressions.md) , [संख्यात्मक_व्यंजक](./numericexpressions.md) )\
**dbfloat** ( [डेटाबेस_संख्या](./integerexpressions.md) , [रिकॉर्डसेट_संख्या](./integerexpressions.md) , [संख्यात्मक_व्यंजक](./numericexpressions.md) )\
**dbfloat** ( [स्ट्रिंग_व्यंजक](./stringexpressions.md) )\
**dbfloat** ( [डेटाबेस_संख्या](./integerexpressions.md) , [स्ट्रिंग_व्यंजक](./stringexpressions.md) )\
**dbfloat** ( [डेटाबेस_संख्या](./integerexpressions.md) , [रिकॉर्डसेट_संख्या](./integerexpressions.md) , [स्ट्रिंग_व्यंजक](./stringexpressions.md) )

[दशमलव_व्यंजक](./floatexpressions.md) लौटाता है

### विवरण

खुले रिकॉर्डसेट की वर्तमान पंक्ति के दिए गए स्तंभ (संख्या या नाम से) से एक दशमलव मान लौटाता है। अगर फ़ील्ड NULL है तो दशमलव संख्या 0.0 लौटती है। NULL की जाँच [DBNull](./dbnull.md) फ़ंक्शन से की जा सकती है।

### उदाहरण

उपयोग का उदाहरण [DBOpen](./dbopen.md) पृष्ठ पर देखें।

### यह भी देखें

*(देखें [अनुक्रमणिका](./start.md)।)*

### बाहरी लिंक

डेटाबेस के बारे में सामान्य और SQLite के बारे में विशेष जानकारी [SQLite होम पेज](http://sqlite.org) और [विकिपीडिया पर SQL](http://en.wikipedia.org/wiki/SQL) पर मिल सकती है।

### इतिहास

|          |                                          |
|----------|------------------------------------------|
| 0.9.6y   | इस संस्करण में नया                       |
| 0.9.9.19 | 8 डेटाबेस कनेक्शनों की सुविधा जोड़ी गई   |
| 0.9.9.22 | स्तंभ का नाम या उपनाम जोड़ा गया          |
