---
title: "Opensavefiledialog"
sidebar_label: "Opensavefiledialog"
---

## OpenFileDialog (फ़ंक्शन) और SaveFileDialog (फ़ंक्शन)

### प्रारूप

**openfiledialog** ( [संदेश](./stringexpressions.md), [पथ](./stringexpressions.md), [फ़िल्टर](./stringexpressions.md) )\
**savefiledialog** ( [संदेश](./stringexpressions.md), [पथ](./stringexpressions.md), [फ़िल्टर](./stringexpressions.md) )\
[फ़ाइल_नाम](./stringexpressions.md) लौटाता है, या कोई फ़ाइल न चुनी गई हो तो “”।

### विवरण

एक सिस्टम डायलॉग दिखाता है जिसमें उपयोगकर्ता कोई मौजूदा फ़ाइल (खोलना/सेव करना) या नया फ़ाइल नाम (सेव करना) चुन सकता है। फ़ंक्शन के तीन पैरामीटर हैं: 1) डायलॉग विंडो के ऊपर दिखने वाला संदेश, 2) वह पथ या फ़ाइल नाम जहाँ डायलॉग खुलता है, और 3) ख़ास फ़ाइल प्रकारों के फ़िल्टर वाली एक स्ट्रिंग।

अगर पथ खाली स्ट्रिंग ’’ है तो वर्तमान फ़ोल्डर खुलता है। फ़िल्टर “नाम (\*.ext \*.ext…)” प्रारूप में दिए जा सकते हैं; कई फ़िल्टर चाहिए तो उन्हें दो सेमीकोलन से अलग करें।

#### - उदाहरण

    f = openfiledialog("",".","Images (*.png *.xpm *.jpg);;Text files (*.txt);;XML files (*.xml)")
    print f

### अनुमतियाँ

इनमें से किसी भी फ़ंक्शन से लौटा पथ उपयोगकर्ता ने चुना है, और बाद में बिना और पूछे खोला जा सकता है,
भले वह प्रोग्राम के अपने फ़ोल्डर के बाहर हो। कंप्यूटर पर कहीं और की फ़ाइल पर काम करने का यही साफ़
तरीका है। देखें [फ़ाइल और फ़ोल्डर अनुमतियाँ](./filepermissions.md)।

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इस संस्करण में नया

2.0.0.6
