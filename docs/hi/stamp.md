---
title: "Stamp"
sidebar_label: "Stamp"
---

## Stamp (स्टेटमेंट)

### प्रारूप

**stamp** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चर\[](./arrays.md)\]\
**stamp** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चर\[](./arrays.md)\] )\
**stamp** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**stamp** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [चर\[](./arrays.md)\]\
**stamp** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [चर\[](./arrays.md)\] )\
**stamp** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )\
**stamp** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [घुमाव_व्यंजक](./floatexpressions.md), [चर\[](./arrays.md)\]\
**stamp** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [घुमाव_व्यंजक](./floatexpressions.md), [चर\[](./arrays.md)\] )\
**stamp** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [घुमाव_व्यंजक](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**stamp** ([x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [घुमाव_व्यंजक](./floatexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**stamp** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [घुमाव_व्यंजक](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**stamp** ([x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [घुमाव_व्यंजक](./floatexpressions.md), [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )

### विवरण

एक बहुभुज बनाता है। बहुभुज की भुजाएँ ऐरे में रखे मानों से तय होती हैं, जो क्रम से x,y जोड़ों में रखे होने चाहिए। एक-आयामी ऐरे की लंबाई/2, या दो-आयामी ऐरे की पंक्तियों की संख्या, बिंदुओं की संख्या तय करती है।

एक-आयामी ऐरे और सूचियों में कम से कम छह मान और सम संख्या में मान होने चाहिए। दो-आयामी ऐरे में 3 या अधिक पंक्तियाँ हो सकती हैं पर दो स्तंभ होने चाहिए।

निर्देशांक पूर्ण संख्याएँ या भिन्न हो सकते हैं। जब तक कोई [Window](./window.md) सेट न हो, वे पिक्सेल में मापे जाते हैं; Window सेट होने पर वे उसी की इकाइयों में होते हैं।

### विवरण

x, y पर ऊपरी बाएँ कोने (मूल बिंदु) वाला एक बहुभुज बनाता है। वैकल्पिक रूप से बहुभुज का आकार दिए गए पैमाने से बदलता है (1=सामान्य आकार), और बहुभुज को मूल बिंदु के चारों ओर दिए गए कोण से घुमाता भी है (घड़ी की दिशा में, रेडियन में)। बहुभुज के शीर्ष ऐरे के मानों से तय होते हैं, जो क्रम से x,y जोड़ों में रखे होने चाहिए। ऐरे की लंबाई/2 बिंदुओं की संख्या तय करती है। मुद्रित बहुभुज कोष्ठकों {} में घिरी x,y जोड़ों की सूची से भी दिया जा सकता है।

### उदाहरण

नीचे के दोनों कोड ब्लॉक ग्राफ़िक्स विंडो पर दो हरे त्रिभुज बनाएँगे:

    clg blue
    color green
    tri = {{0, 0}, {200, 200}, {0, 200}}
    # त्रिभुज को 100,100 पर मुद्रित करें (पूरा आकार)
    stamp 100, 100, tri[]
    # त्रिभुज को 350,100 पर मुद्रित करें (आधा आकार)
    stamp 350, 100, .5, tri[]

    clg blue
    color green
    # त्रिभुज को 100,100 पर मुद्रित करें (पूरा आकार)
    stamp 100, 100, {{0, 0}, {200, 200}, {0, 200}}
    # त्रिभुज को 350,100 पर मुद्रित करें (आधा आकार)
    stamp 350, 100, .5, {0, 0, 200, 200, 0, 200}

दोनों प्रोग्राम यह बनाएँगे:\
![stamp.png](@site/static/img/wiki/en/stamp.png)

### यह भी देखें

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### इतिहास

|            |                                          |
|------------|------------------------------------------|
| 0.9.4      | इस संस्करण में नया                       |
| 1.99.99.55 | दो-आयामी सूची समर्थन जोड़ा गया           |
| 1.99.99.72 | ऐरे चर देते समय ज़रूरी \[\] जोड़ा गया    |
