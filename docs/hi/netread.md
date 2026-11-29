---
title: "Netread"
sidebar_label: "Netread"
---

## NetRead (फ़ंक्शन)

### प्रारूप

**netread**\
**netread** ( )\
**netread** ( [नेटवर्क_सॉकेट_संख्या](./integerexpressions.md) )

[स्ट्रिंग_व्यंजक](./stringexpressions.md) लौटाता है

### विवरण

दिए गए नेटवर्क कनेक्शन से डेटा पढ़कर स्ट्रिंग के रूप में लौटाता है। यह फ़ंक्शन डेटा मिलने तक इंतज़ार करता है। [नेटवर्क_सॉकेट_संख्या](./integerexpressions.md) न दी जाए तो सॉकेट संख्या शून्य (0) इस्तेमाल होती है।

### उदाहरण

उपयोग का उदाहरण [NetConnect](./netconnect.md) पृष्ठ पर देखें।

### यह भी देखें

[Freenet](./freenet.md), [NetAddress](./netaddress.md), [NetClose](./netclose.md), [NetConnect](./netconnect.md), [NetData](./netdata.md), [NetListen](./netlisten.md), [NetRead](./netread.md), [NetWrite](./netwrite.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.6.31 | इस संस्करण में नया |
