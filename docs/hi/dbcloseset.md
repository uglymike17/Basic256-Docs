---
title: "Dbcloseset"
sidebar_label: "Dbcloseset"
---

## DBCloseSet (स्टेटमेंट)

### प्रारूप

**dbcloseset**\
**dbcloseset** ( )\
**dbcloseset** [डेटाबेस_संख्या](./integerexpressions.md)\
**dbcloseset** ( [डेटाबेस_संख्या](./integerexpressions.md) )\
**dbcloseset** [डेटाबेस_संख्या](./integerexpressions.md) , [रिकॉर्डसेट_संख्या](./integerexpressions.md)\
**dbcloseset** ( [डेटाबेस_संख्या](./integerexpressions.md), [रिकॉर्डसेट_संख्या](./integerexpressions.md) )

### विवरण

[DBOpenSet](./dbopenset.md) से खोला गया वर्तमान रिकॉर्ड सेट बंद करता है।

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
