---
title: "Rect"
sidebar_label: "Rect"
---

## Rect (स्टेटमेंट)

### प्रारूप

**rect** [x_स्थिति](./numericexpressions.md),[y_स्थिति](./numericexpressions.md),[चौड़ाई](./numericexpressions.md),[ऊँचाई](./numericexpressions.md)\
**rect** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चौड़ाई](./numericexpressions.md), [ऊँचाई](./numericexpressions.md) )

### विवरण

वर्तमान पेन और ब्रश रंगों से [चौड़ाई](./numericexpressions.md) x [ऊँचाई](./numericexpressions.md) पिक्सेल का आयत बनाता है। ऊपरी बायाँ कोना [x_स्थिति](./numericexpressions.md),[y_स्थिति](./numericexpressions.md) पर होता है।

निर्देशांक पूर्ण संख्याएँ या भिन्न हो सकते हैं। जब तक कोई [Window](./window.md) सेट न हो, वे पिक्सेल में मापे जाते हैं; Window सेट होने पर वे उसी की इकाइयों में होते हैं।

### उदाहरण

    clg

    color red
    rect 50,50,150,150

    penwidth 10
    color blue, yellow
    rect 100,100,150,150

    color green, clear
    rect 10,130,280,40

यह बनाता है:\
![rect.png](@site/static/img/wiki/rect.png)

### यह भी देखें

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### इतिहास

|     |     |
|-----|-----|
|     |     |
