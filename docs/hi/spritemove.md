---
title: "Spritemove"
sidebar_label: "Spritemove"
---

## Spritemove (स्टेटमेंट)

### प्रारूप

**spritemove** *स्प्राइट_संख्या*, [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md)\
**spritemove** ( *स्प्राइट_संख्या*, [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md) )\
**spritemove** *स्प्राइट_संख्या*, [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md)\
**spritemove** ( *स्प्राइट_संख्या*, [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md) )\
**spritemove** *स्प्राइट_संख्या*, [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [घुमाव_व्यंजक](./floatexpressions.md)\
**spritemove** ( *स्प्राइट_संख्या*, [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [घुमाव_व्यंजक](./floatexpressions.md) )

### विवरण

स्प्राइट को उसकी वर्तमान स्थिति से दिए गए पिक्सेल जितना खिसकाता है। स्प्राइट स्क्रीन के किनारे पर नहीं रुकता: वह आंशिक या पूरी तरह स्क्रीन के बाहर जा सकता है, इसलिए उसे दिखता रखना चाहने वाले प्रोग्राम को ख़ुद [Spritex](./spritex.md) और [Spritey](./spritey.md) जाँचने चाहिए। वैकल्पिक [घुमाव_व्यंजक](./floatexpressions.md) और [पैमाना_व्यंजक](./floatexpressions.md) पैरामीटर देकर स्प्राइट को घुमाया या उसका पैमाना बदला जा सकता है। [घुमाव_व्यंजक](./floatexpressions.md) का कोण रेडियन में मापा जाता है। घुमाव और पैमाना स्प्राइट की पिछली स्थिति के सापेक्ष होते हैं।

### यह भी देखें

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### इतिहास

|          |                                  |
|----------|----------------------------------|
| 0.9.6n   | इस संस्करण में नया               |
| 0.9.9.15 | घुमाव और पैमाना जोड़े गए         |
