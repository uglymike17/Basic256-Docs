---
title: "Chord"
sidebar_label: "Chord"
---

## Chord (स्टेटमेंट)

### प्रारूप

**chord** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चौड़ाई](./numericexpressions.md), [ऊँचाई](./numericexpressions.md), [आरंभ_कोण](./numericexpressions.md), [कोण_चौड़ाई](./numericexpressions.md)\
**chord** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चौड़ाई](./numericexpressions.md), [ऊँचाई](./numericexpressions.md), [आरंभ_कोण](./numericexpressions.md), [कोण_चौड़ाई](./numericexpressions.md) )\
**chord** [केंद्र_x_स्थिति](./numericexpressions.md), [केंद्र_y_स्थिति](./numericexpressions.md), [त्रिज्या](./numericexpressions.md), [आरंभ_कोण](./numericexpressions.md), [कोण_चौड़ाई](./numericexpressions.md)\
**chord** ( [केंद्र_x_स्थिति](./numericexpressions.md), [केंद्र_y_स्थिति](./numericexpressions.md), [त्रिज्या](./numericexpressions.md), [आरंभ_कोण](./numericexpressions.md), [कोण_चौड़ाई](./numericexpressions.md) )

### विवरण

वृत्त या दीर्घवृत्त के एक चाप और एक जीवा (chord) से घिरा क्षेत्र बनाता है। यह या तो एक घेरने वाले आयत के अंदर बनता है ([x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चौड़ाई](./numericexpressions.md) और [ऊँचाई](./numericexpressions.md) से तय), या किसी वृत्त को घेरने वाले वर्ग के अंदर ([केंद्र_x_स्थिति](./numericexpressions.md), [केंद्र_y_स्थिति](./numericexpressions.md) और [त्रिज्या](./numericexpressions.md) से तय)। कोण 12 बजे की स्थिति से घड़ी की दिशा में, रेडियन में मापे जाते हैं।

जैसा नीचे के उदाहरण में दिखता है, कोण की चौड़ाई पूरे चक्कर (2\*pi) के बराबर रखकर chord से भरा हुआ वृत्त या दीर्घवृत्त बनाया जा सकता है।

निर्देशांक पूर्ण संख्याएँ या भिन्न हो सकते हैं। जब तक कोई [Window](./window.md) सेट न हो, वे पिक्सेल में मापे जाते हैं; Window सेट होने पर वे उसी की इकाइयों में होते हैं।

### उदाहरण

    # chord_example.kbs
    # 2012-12-29 j.m.reneau
    #
    # chord स्टेटमेंट का उदाहरण, 0.9.9.25 में जोड़ा गया

    clg
    color black
    rect 140,50,20,150
    color blue
    chord 0,0,300,200,radians(-60), radians(120)
    chord 100,175,60,50,radians(90),radians(180)

    color green
    chord 200,200,25,75,0,pi*2

यह बनाता है:\
![chord_example](@site/static/img/wiki/chord_example.png)

### यह भी देखें

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### इतिहास

|            |                                                 |
|------------|-------------------------------------------------|
| 0.9.9.25   | इस संस्करण में नया                              |
| 1.99.99.65 | वृत्त से तय होने वाला घेरने वाला वर्ग जोड़ा गया |
