---
title: "Regexminimal"
sidebar_label: "Regexminimal"
---

## RegexMinimal (स्टेटमेंट)

### प्रारूप

**regexminimal** ( [बूलियन_व्यंजक](./booleanexpressions.md) )\
**regexminimal** [बूलियन_व्यंजक](./booleanexpressions.md)

### विवरण

अंदर इस्तेमाल होने वाली रेगुलर एक्सप्रेशन लाइब्रेरी (QRegExp) यह तय करने के लिए ‘?’ के इस्तेमाल का समर्थन नहीं करती कि कोई दोहराव लालची (greedy) है या आलसी (lazy), पर यह गुण हर RegExp उपयोग के लिए सेट किया जा सकता है। **regexminimal** स्टेटमेंट प्रोग्राम के ख़त्म होने तक रेगुलर एक्सप्रेशन इस्तेमाल करने वाले सभी स्टेटमेंटों का व्यवहार सेट करता है। डिफ़ॉल्ट मान *false* है, जो “लालची” स्वभाव बताता है।

### उदाहरण

    a$ = "abcdefgabcdefgabcdefg"

    regexminimal false
    print midx(a$,"e.*g")

    regexminimal true
    print midx(a$,"e.*g")

दिखाता है:

    efgabcdefgabcdefg
    efg

### यह भी देखें

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### इतिहास

|         |                |
|---------|----------------|
| 1.1.2.7 | इस संस्करण में नया |
