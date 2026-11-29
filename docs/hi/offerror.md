---
title: "OffError"
sidebar_label: "OffError"
---

## OffError (स्टेटमेंट)

### प्रारूप

**offerror**

### विवरण

[OnError](./onerror.md) स्टेटमेंट से परिभाषित आख़िरी त्रुटि ट्रैप हटाता है। त्रुटि ट्रैप एक स्टैक में रखे जाते हैं: अगर कोई पहले वाला ट्रैप अब भी परिभाषित है, तो वह फिर से सक्रिय हो जाता है। सभी ट्रैप हट जाने पर त्रुटि-पकड़ डिफ़ॉल्ट व्यवहार पर लौट आती है, और त्रुटि प्रोग्राम को रोक देती है।

### उदाहरण

उपयोग के उदाहरण [OnError](./onerror.md) और [ThrowError](./throwerror.md) पृष्ठों पर देखें।

### यह भी देखें

[त्रुटि कोड](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### इतिहास

|        |                |
|--------|----------------|
| 0.9.6z | इस संस्करण में नया |
