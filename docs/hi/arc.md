---
title: "Arc"
sidebar_label: "Arc"
---

## Arc (स्टेटमेंट)

### प्रारूप

**arc** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चौड़ाई](./numericexpressions.md), [ऊँचाई](./numericexpressions.md), [आरंभ_कोण](./numericexpressions.md), [कोण_चौड़ाई](./numericexpressions.md)\
**arc** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चौड़ाई](./numericexpressions.md), [ऊँचाई](./numericexpressions.md), [आरंभ_कोण](./numericexpressions.md), [कोण_चौड़ाई](./numericexpressions.md) )\
**arc** [केंद्र_x_स्थिति](./numericexpressions.md), [केंद्र_y_स्थिति](./numericexpressions.md), [त्रिज्या](./numericexpressions.md), [आरंभ_कोण](./numericexpressions.md), [कोण_चौड़ाई](./numericexpressions.md)\
**arc** ( [केंद्र_x_स्थिति](./numericexpressions.md), [केंद्र_y_स्थिति](./numericexpressions.md), [त्रिज्या](./numericexpressions.md), [आरंभ_कोण](./numericexpressions.md), [कोण_चौड़ाई](./numericexpressions.md) )

### विवरण

एक चाप (वृत्त या दीर्घवृत्त का एक भाग) बनाता है। चाप या तो एक घेरने वाले आयत के अंदर बनता है ([x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चौड़ाई](./numericexpressions.md) और [ऊँचाई](./numericexpressions.md) से तय), या किसी वृत्त को घेरने वाले वर्ग के अंदर ([केंद्र_x_स्थिति](./numericexpressions.md), [केंद्र_y_स्थिति](./numericexpressions.md) और [त्रिज्या](./numericexpressions.md) से तय)। कोण 12 बजे की स्थिति से घड़ी की दिशा में, रेडियन में मापे जाते हैं।

Arc से एक बिना भरा वृत्त या दीर्घवृत्त भी बनाया जा सकता है, बस कोण की चौड़ाई पूरे चक्कर (2\*pi) के बराबर रखें।

निर्देशांक पूर्ण संख्याएँ या भिन्न हो सकते हैं। जब तक कोई [Window](./window.md) सेट न हो, वे पिक्सेल में मापे जाते हैं; Window सेट होने पर वे उसी की इकाइयों में होते हैं।

### उदाहरण

    # arc_example.kbs
    # 2012-12-29 j.m.reneau
    #
    # arc स्टेटमेंट का उदाहरण, 0.9.9.25 में जोड़ा गया

    clg
    color black
    for t = 1 to 100 step 3
       arc 150-t,150-t,t*2,t*2,0,pi*2*t/100
    next t

यह बनाता है:\
![arc_example](@site/static/img/wiki/arc_example.png)

### यह भी देखें

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### इतिहास

|            |                                                 |
|------------|-------------------------------------------------|
| 0.9.9.25   | इस संस्करण में नया                              |
| 1.99.99.65 | वृत्त से तय होने वाला घेरने वाला वर्ग जोड़ा गया |
