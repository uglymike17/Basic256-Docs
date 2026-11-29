---
title: "Locate"
sidebar_label: "Locate"
---

## Locate (स्टेटमेंट)

### प्रारूप

**locate** [स्तंभ](./integerexpressions.md), [पंक्ति](./integerexpressions.md)\
**locate** ( [स्तंभ](./integerexpressions.md), [पंक्ति](./integerexpressions.md) )

### विवरण

टेक्स्ट आउटपुट विंडो में टेक्स्ट कर्सर को खिसकाता है, ताकि अगला [Print](./print.md) अपने अक्षर पहले से मौजूद चीज़ों के अंत में रखने के बजाय वहाँ रखे जहाँ आप कहें।

स्तंभ और पंक्तियाँ **शून्य से** गिनी जाती हैं, ग्राफ़िक्स विंडो की तरह ही दिशा में: **locate** 0, 0 ऊपरी बायाँ कोना है, पहली संख्या आड़ी है और दूसरी नीचे की ओर।

**locate** के बाद छापा गया टेक्स्ट जिन अक्षरों पर पड़ता है उन्हें आगे धकेलने के बजाय उनकी *जगह ले लेता है*। इसी से प्रोग्राम एक ही जगह को बार-बार फिर से लिख सकता है -- स्कोर, घड़ी, काउंटर -- आसपास का सब कुछ फिर से बनाए बिना:

    for n = 1 to 10
       locate 10, 5
       print "tick " + n + "   ";
       pause 0.2
    next n

जो पंक्तियाँ और स्तंभ अभी मौजूद नहीं हैं वे ख़ाली जगह से भर दिए जाते हैं, इसलिए **locate** ख़ाली विंडो पर भी हमेशा वहीं पहुँचता है जहाँ कहा गया। [TextScreen](./textscreen.md) से तय विंडो में भरने या बढ़ने को कुछ नहीं होता, इसलिए स्क्रीन के बाहर का स्तंभ या पंक्ति स्क्रीन के सबसे नज़दीकी स्तंभ या पंक्ति पर ले जाया जाता है।

अकेले [Print](./print.md) पर कोई असर नहीं पड़ता। कर्सर टेक्स्ट के अंत पर हो, जहाँ [Print](./print.md) उसे छोड़ता है, तो बदलने या ध्यान देने को कुछ नहीं होता।

[TextCol](./textcol.md) और [TextRow](./textrow.md) स्थिति वापस पढ़ते हैं।

:::note
सामान्य टेक्स्ट विंडो में एक स्तंभ एक *अक्षर* है, विंडो के आर-पार कोई तय दूरी नहीं, इसलिए **locate** से बना बॉक्स, या उससे संरेखित अंकों के स्तंभ, केवल स्थिर-चौड़ाई वाले फ़ॉन्ट में सीधे आते हैं -- जैसे [TextFont](./textfont.md) "Courier New"। अगर आप चाहते हैं कि फ़ॉन्ट कोई भी हो स्तंभ स्तंभ ही रहे, तो [TextScreen](./textscreen.md) इस्तेमाल करें।
:::

### उदाहरण

    textfont "Courier New", 12
    cls

    # कर्सर खिसकाकर बना बॉक्स, स्ट्रिंगों को भरकर नहीं
    locate 4, 2
    print "+--------------+";
    for r = 3 to 6
       locate 4, r
       print "|              |";
    next r
    locate 4, 7
    print "+--------------+";

    locate 6, 4
    print "hello there";

    locate 0, 9
    print "the box was drawn by position alone"

### यह भी देखें

[Cls](./cls.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### इतिहास

|         |                |
|---------|----------------|
| 2.3     | इस संस्करण में नया |
