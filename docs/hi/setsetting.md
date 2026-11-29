---
title: "Setsetting"
sidebar_label: "Setsetting"
---

## SetSetting (स्टेटमेंट)

### प्रारूप

**setsetting** [प्रोग्राम_नाम](./stringexpressions.md), [सेटिंग_कुंजी_नाम](./stringexpressions.md), [स्ट्रिंग_व्यंजक](./stringexpressions.md)\
**setsetting** ( [प्रोग्राम_नाम](./stringexpressions.md), [सेटिंग_कुंजी_नाम](./stringexpressions.md), [स्ट्रिंग_व्यंजक](./stringexpressions.md) )

### विवरण

एक [स्ट्रिंग_व्यंजक](./stringexpressions.md) को सिस्टम रजिस्ट्री (या किसी दूसरे स्थायी भंडार) में सेव करता है। [प्रोग्राम_नाम](./stringexpressions.md) और [सेटिंग_कुंजी_नाम](./stringexpressions.md) सेटिंगों को वर्गीकृत करने के लिए हैं, ताकि ज़रूरत पड़ने पर वे मिल सकें और कोई दूसरा प्रोग्राम उन्हें ग़लती से न बदले।

सेव किया गया मान दूसरे BASIC-256 प्रोग्रामों को भी मिलेगा और लंबे समय तक उपलब्ध रहना चाहिए।

यह स्टेटमेंट सिस्टम सुरक्षा के संभावित कारणों से बंद किया जा सकता है। इसकी उपलब्धता IDE में संपादन\>वरीयताएँ मेनू में तय होती है।

### उदाहरण

    setsetting "thisprogram", "testsetting", "value of setting"
    print getsetting("thisprogram", "testsetting")

यह छापेगा:

    value of setting

### यह भी देखें

[GetSetting](./getsetting.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.6.38 | इस संस्करण में नया |
