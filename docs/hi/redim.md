---
title: "Redim"
sidebar_label: "Redim"
---

## Redim (स्टेटमेंट)

### प्रारूप

**redim** [ऐरे_चर](./arrays.md) ( *पूर्णांक* )\
**redim** [ऐरे_चर](./arrays.md) ( *पूर्णांक* ) **fill** [व्यंजक](./expressions.md)\
**redim** [ऐरे_चर](./arrays.md) \[ *पूर्णांक* \]\
**redim** [ऐरे_चर](./arrays.md) \[ *पूर्णांक* \] **fill** [व्यंजक](./expressions.md)
**redim** [ऐरे_चर](./arrays.md) ( [पंक्तियों_की_संख्या](./integerexpressions.md) , [स्तंभों_की_संख्या](./integerexpressions.md))\
**redim** [ऐरे_चर](./arrays.md) ( [पंक्तियों_की_संख्या](./integerexpressions.md) , [स्तंभों_की_संख्या](./integerexpressions.md)) **fill** [व्यंजक](./expressions.md)\
**redim** [ऐरे_चर](./arrays.md) \[ [पंक्तियों_की_संख्या](./integerexpressions.md) , [स्तंभों_की_संख्या](./integerexpressions.md)\]\
**redim** [ऐरे_चर](./arrays.md) \[ [पंक्तियों_की_संख्या](./integerexpressions.md) , [स्तंभों_की_संख्या](./integerexpressions.md)\] **fill** [व्यंजक](./expressions.md)\

### विवरण

पहले से बने ऐरे का आकार बदलता है, डेटा बनाए रखते हुए। ऐरे बड़ा होने पर नए तत्वों को एक आरंभिक मान मिलता है ताकि उन्हें तुरंत पढ़ा जा सके: **$** पर ख़त्म होने वाले चर के लिए खाली स्ट्रिंग, और बाकी हर चर के लिए पूर्ण संख्या 0। उन्हें अपना आरंभिक मान देने के लिए fill खंड जोड़ें। दोनों ही तरह भराव केवल नए तत्वों तक पहुँचता है, इसलिए ऐरे में पहले से मौजूद मान हमेशा बचे रहते हैं। ऐरे छोटा होने पर अंत से कटे तत्व खो जाते हैं।

### यह भी देखें

[ArrayBase](./arraybase.md), [ArrayLength](./arraylength.md), [Assigned](./assigned.md), [Dim](./dim.md), [Fill](./fill.md), [Map](./map.md), [Mat](./mat.md), [Redim](./redim.md), [TypeOf](./typeof.md), [Unassign](./unassign.md), [VariableWatch](./variablewatch.md)

### इतिहास

|            |                                                  |
|------------|--------------------------------------------------|
| 0.9.5t     | इस संस्करण में नया                               |
| 1.99.99.57 | बिना मान वाले तत्वों के लिए fill जोड़ा गया       |
| 2.1        | नए तत्व बिना मान के छोड़े जाने के बजाय 0 से (या $ वाले नाम में "" से) भरे जाते हैं |
