---
title: "Getsetting"
sidebar_label: "Getsetting"
---

## GetSetting (फ़ंक्शन)

### प्रारूप

**getsetting** ( [प्रोग्राम_नाम](./stringexpressions.md), [सेटिंग_कुंजी_नाम](./stringexpressions.md) )

[स्ट्रिंग_व्यंजक](./stringexpressions.md) लौटाता है

### विवरण

सिस्टम रजिस्ट्री (या किसी दूसरे स्थायी भंडार) से एक सेटिंग पढ़ता है। पहले सेव की गई सेटिंग तक पहुँचने के लिए इस फ़ंक्शन को [प्रोग्राम_नाम](./stringexpressions.md) और [सेटिंग_कुंजी_नाम](./stringexpressions.md) चाहिए। माँगी गई सेटिंग पहले कभी सेट न हुई हो तो खाली स्ट्रिंग “” लौटती है।

सेव किया गया मान दूसरे BASIC-256 प्रोग्रामों को भी मिलेगा और लंबे समय तक उपलब्ध रहना चाहिए।

यह स्टेटमेंट सिस्टम सुरक्षा के संभावित कारणों से बंद किया जा सकता है। इसकी उपलब्धता IDE में संपादन\>वरीयताएँ मेनू में तय होती है।

### यह भी देखें

[SetSetting](./setsetting.md)

### उदाहरण

    setsetting "thisprogram", "testsetting", "value of setting"
    print getsetting("thisprogram", "testsetting")

यह छापेगा:

    value of setting

### इस संस्करण में नया

0.9.6.38
