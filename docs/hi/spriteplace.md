---
title: "Spriteplace"
sidebar_label: "Spriteplace"
---

## Spriteplace (स्टेटमेंट)

### प्रारूप

**spriteplace** *स्प्राइट_संख्या*, [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md)\
**spriteplace** ( *स्प्राइट_संख्या*, [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md) )\
**spriteplace** *स्प्राइट_संख्या*, [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md)\
**spriteplace** ( *स्प्राइट_संख्या*, [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md) )\
**spriteplace** *स्प्राइट_संख्या*, [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [घुमाव_व्यंजक](./floatexpressions.md)\
**spriteplace** ( *स्प्राइट_संख्या*, [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [घुमाव_व्यंजक](./floatexpressions.md) )

### विवरण

स्प्राइट के केंद्र को स्क्रीन पर एक ख़ास जगह (x,y) रखता है। [Imgload](./imgload.md) की तरह, स्प्राइट की स्थिति उसके केंद्र के सापेक्ष होती है, ज़्यादातर दूसरे ग्राफ़िकल स्टेटमेंटों की तरह ऊपरी बाएँ कोने के सापेक्ष नहीं।\
\
वैकल्पिक [घुमाव_व्यंजक](./floatexpressions.md) और [पैमाना_व्यंजक](./floatexpressions.md) पैरामीटर देकर स्प्राइट को घुमाया या उसका पैमाना बदला जा सकता है। [घुमाव_व्यंजक](./floatexpressions.md) का कोण रेडियन में मापा जाता है।

### उदाहरण

देखें [Spritedim](./spritedim.md)

### यह भी देखें

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### इतिहास

|          |                                  |
|----------|----------------------------------|
| 0.9.6n   | इस संस्करण में नया               |
| 0.9.9.15 | घुमाव और पैमाना जोड़े गए         |
