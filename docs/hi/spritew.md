---
title: "Spritew"
sidebar_label: "Spritew"
---

## Spritew (फ़ंक्शन)

### प्रारूप

**spritew** ( *स्प्राइट_संख्या* )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

लोड किए गए स्प्राइट की चौड़ाई पिक्सेल में लौटाता है, जैसी वह स्क्रीन पर दिखती है।

अगर स्प्राइट का [Spriteplace](./spriteplace.md) या [Spritemove](./spritemove.md) से पैमाना बदला या उसे घुमाया गया है, तो यह बदले हुए स्प्राइट की चौड़ाई है, उस तस्वीर की नहीं जिससे वह बना। 40 पिक्सेल चौड़ा स्प्राइट 3 के पैमाने पर 120 और 0.5 के पैमाने पर 20 मापता है।

घुमाया गया स्प्राइट उतना चौड़ा है जितना घूमने के बाद उसे घेरने वाला सीधा बॉक्स, इसलिए वही 40 पिक्सेल का स्प्राइट एक-आठवाँ चक्कर घूमने पर लगभग 57 और आधे चक्कर पर फिर 40 मापता है। [Spritecollide](./spritecollide.md) इसी बॉक्स से काम करता है, इसलिए **if** x > [graphwidth](./graphwidth.md) - **spritew**(n) / 2 जैसी जाँच पैमाना बदले या घुमाए स्प्राइट को ग्राफ़िक्स क्षेत्र के अंदर रखती है।

### यह भी देखें

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### इतिहास

|        |                                                       |
|--------|-------------------------------------------------------|
| 0.9.6n | इस संस्करण में नया                                    |
| 2.3    | स्प्राइट जिस पैमाने और घुमाव से रखा गया उसका अनुसरण करता है |
