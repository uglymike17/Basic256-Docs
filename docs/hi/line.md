---
title: "Line"
sidebar_label: "Line"
---

## Line (स्टेटमेंट)

### प्रारूप

**line** [x1_स्थिति](./integerexpressions.md), [y1_स्थिति](./integerexpressions.md), [x2_स्थिति](./integerexpressions.md), [y2_स्थिति](./integerexpressions.md)\
**line** ( [x1_स्थिति](./integerexpressions.md), [y1_स्थिति](./integerexpressions.md), [y2_स्थिति](./integerexpressions.md), [y2_स्थिति](./integerexpressions.md) )

### विवरण

वर्तमान पेन [रंग](./color.md) से बिंदु ([x1_स्थिति](./integerexpressions.md), [y1_स्थिति](./integerexpressions.md)) से बिंदु ([x2_स्थिति](./integerexpressions.md), [y2_स्थिति](./integerexpressions.md)) तक एक रेखा खींचता है। रेखा की मोटाई [PenWidth](./penwidth.md) स्टेटमेंट से बदली जा सकती है।

निर्देशांक पूर्ण संख्याएँ या भिन्न हो सकते हैं। जब तक कोई [Window](./window.md) सेट न हो, वे पिक्सेल में मापे जाते हैं; Window सेट होने पर वे उसी की इकाइयों में होते हैं।

### उदाहरण

    clg

    color black

    line 50,50,200,200

    penwidth 5
    line 100,200,200,200

    penwidth 10
    line 100,200,50,50

यह बनाता है:\
![Line](@site/static/img/wiki/line.png)

### यह भी देखें

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### इतिहास

|     |     |
|-----|-----|
|     |     |
