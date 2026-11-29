---
title: "Netdata"
sidebar_label: "Netdata"
---

## NetData (फ़ंक्शन)

### प्रारूप

**netdata**\
**netdata** ( )\
**netdata** ( [नेटवर्क_सॉकेट_संख्या](./integerexpressions.md) )

[बूलियन_व्यंजक](./booleanexpressions.md) लौटाता है

### विवरण

अगर [NetRead](./netread.md) फ़ंक्शन से पढ़े जाने के लिए डेटा इंतज़ार कर रहा है तो सत्य लौटाता है, वरना असत्य। [नेटवर्क_सॉकेट_संख्या](./integerexpressions.md) न दी जाए तो सॉकेट संख्या शून्य (0) इस्तेमाल होती है।

### उदाहरण

उपयोग का उदाहरण [NetConnect](./netconnect.md) पृष्ठ पर देखें।

### यह भी देखें

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.6.31 | इस संस्करण में नया |
