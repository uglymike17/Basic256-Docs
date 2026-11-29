---
title: "Pie"
sidebar_label: "Pie"
---

## Pie (स्टेटमेंट)

### प्रारूप

**pie** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चौड़ाई](./numericexpressions.md), [ऊँचाई](./numericexpressions.md), [आरंभ_कोण](./numericexpressions.md), [कोण_चौड़ाई](./numericexpressions.md)\
**pie** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चौड़ाई](./numericexpressions.md), [ऊँचाई](./numericexpressions.md), [आरंभ_कोण](./numericexpressions.md), [कोण_चौड़ाई](./numericexpressions.md) )\
**pie** [केंद्र_x_स्थिति](./numericexpressions.md), [केंद्र_y_स्थिति](./numericexpressions.md), [त्रिज्या](./numericexpressions.md), [आरंभ_कोण](./numericexpressions.md), [कोण_चौड़ाई](./numericexpressions.md)\
**pie** ( [केंद्र_x_स्थिति](./numericexpressions.md), [केंद्र_y_स्थिति](./numericexpressions.md), [त्रिज्या](./numericexpressions.md), [आरंभ_कोण](./numericexpressions.md), [कोण_चौड़ाई](./numericexpressions.md) )

### विवरण

पाई के आकार का एक टुकड़ा बनाता है, जो या तो एक घेरने वाले आयत के अंदर ([x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चौड़ाई](./numericexpressions.md) और [ऊँचाई](./numericexpressions.md) से तय), या किसी वृत्त को घेरने वाले वर्ग के अंदर ([केंद्र_x_स्थिति](./numericexpressions.md), [केंद्र_y_स्थिति](./numericexpressions.md) और [त्रिज्या](./numericexpressions.md) से तय) होता है। कोण 12 बजे की स्थिति से घड़ी की दिशा में, रेडियन में मापे जाते हैं।

निर्देशांक पूर्ण संख्याएँ या भिन्न हो सकते हैं। जब तक कोई [Window](./window.md) सेट न हो, वे पिक्सेल में मापे जाते हैं; Window सेट होने पर वे उसी की इकाइयों में होते हैं।

### उदाहरण

    # pie_chart.kbs
    # 2012-12-29 j.m.reneau
    #
    # pie स्टेटमेंट का उदाहरण, 0.9.9.25 में जोड़ा गया

    dim data(5)
    data = {1,3,5,7,10}
    dim colors(5)
    colors = {red,blue,green,yellow,cyan}
    total = 0
    for n = 0 to data[?]-1
       total += data[n]
    next n

    clg
    font "Arial", 20,100
    startangle = 0
    for n = 0 to data[?]-1
       # पाई के टुकड़े की चौड़ाई रेडियन में निकालें
       slicesize = 2*pi*data[n]/total
       color colors[n]
       pie 50,50,200,200,startangle,slicesize
       # मान की संख्या पाई के बाहर लिखें
       text 140+sin(startangle+slicesize*.5)*120, 140-cos(startangle+slicesize*.5)*120, data[n]
       startangle += slicesize
    next n

यह बनाता है:\
![Pie_Chart](@site/static/img/wiki/pie_chart.png)

### यह भी देखें

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### इतिहास

|            |                                                 |
|------------|-------------------------------------------------|
| 0.9.9.25   | इस संस्करण में नया                              |
| 1.99.99.65 | वृत्त से तय होने वाला घेरने वाला वर्ग जोड़ा गया |
