---
title: "Circle"
sidebar_label: "Circle"
---

## Circle (स्टेटमेंट)

### प्रारूप

**circle** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [त्रिज्या_व्यंजक](./numericexpressions.md)\
**circle** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [त्रिज्या_व्यंजक](./numericexpressions.md) )

### विवरण

वर्तमान पेन और ब्रश रंगों से x,y पर केंद्र और r त्रिज्या वाला वृत्त बनाता है।

निर्देशांक पूर्ण संख्याएँ या भिन्न हो सकते हैं। जब तक कोई [Window](./window.md) सेट न हो, वे पिक्सेल में मापे जाते हैं; Window सेट होने पर वे उसी की इकाइयों में होते हैं।

### उदाहरण

    clg

    color red
    circle 125,125,80

    penwidth 5
    color orange, yellow
    circle 250,250,125

    penwidth 10
    color blue, clear
    circle 375,375,80

यह बनाता है:\
![Circle](@site/static/img/wiki/circle.png)

### यह भी देखें

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)
