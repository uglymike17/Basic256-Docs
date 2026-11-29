---
title: "DBOpen"
sidebar_label: "DBOpen"
---

## DBOpen (स्टेटमेंट)

### प्रारूप

**dbopen** [फ़ाइल_नाम](./stringexpressions.md)\
**dbopen** ( [फ़ाइल_नाम](./stringexpressions.md) )\
**dbopen** [डेटाबेस_संख्या](./integerexpressions.md) , [फ़ाइल_नाम](./stringexpressions.md)\
**dbopen** ( [डेटाबेस_संख्या](./integerexpressions.md) , [फ़ाइल_नाम](./stringexpressions.md) )

### विवरण

एक SQLite डेटाबेस फ़ाइल खोलता है। फ़ाइल मौजूद न हो तो उसे बना देता है। किसी प्रोग्राम में एक साथ आठ तक डेटाबेस कनेक्शन हो सकते हैं। डेटाबेस संख्या न दी जाए तो कनेक्शन 0 इस्तेमाल होता है।

### उदाहरण

    #डेटाबेस foo - डेटाबेस बनाएँ, तालिका भरें, रिकॉर्डसेट खोलें और तालिका से डेटा पढ़ें।

    # नई डेटाबेस फ़ाइल बनाएँ या उसे खोलें
    dbopen "dbtest.sqlite3"

    # पुरानी foo तालिका हटाएँ - नया डेटाबेस हो तो त्रुटि पकड़ें
    onerror errortrap
    dbexecute "drop table foo;"
    offerror
    # बनाएँ और भरें
    dbexecute "create table foo (id integer, words text, value decimal);"
    dbexecute "insert into foo values (1,'one',3.14);"
    dbexecute "insert into foo values (2,'two',6.28);"
    dbexecute "insert into foo values (3,'three',9.43);"

    # रिकॉर्डसेट खोलें और डेटा की पंक्तियों पर लूप चलाएँ
    dbopenset "select * from foo order by words;"
    while dbrow()
        print dbint(0) + dbstring(1) + dbfloat(2)
    end while
    dbcloseset

    # सब समेट दें
    dbclose
    end

    errortrap:
    # त्रुटि स्वीकार करें - कुछ न दिखाएँ - अगले स्टेटमेंट पर लौटें
    return

यह दिखाएगा:

    1one3.14
    3three9.43
    2two6.28

### अनुमतियाँ

डेटाबेस फ़ाइल जाँची जाती है। प्रोग्राम के अपने फ़ोल्डर में, या उसके नीचे, का डेटाबेस बिना पूछे खुलता है;
कंप्यूटर पर कहीं और का डेटाबेस उपयोगकर्ता से अनुमति माँगता है, और अनुमति न मिलने पर स्टेटमेंट
`ERROR_PERMISSION` के साथ विफल होता है।

डेटाबेस खोलने से प्रोग्राम को उसके ज़रिए पूरी डिस्क पर छूट नहीं मिलती: [DbExecute](./dbexecute.md) को
दिए गए `ATTACH DATABASE` या `VACUUM INTO` स्टेटमेंट में नामित फ़ाइल भी इसी तरह जाँची जाती है। देखें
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
