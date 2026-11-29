---
title: "Text"
sidebar_label: "Text"
---

## Text (स्टेटमेंट)

### प्रारूप

**text** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [स्ट्रिंग_व्यंजक](./stringexpressions.md)\
**text** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [स्ट्रिंग_व्यंजक](./stringexpressions.md) )

### विवरण

वर्तमान रंग और फ़ॉन्ट से ग्राफ़िक्स आउटपुट विंडो पर [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md) पर एक टेक्स्ट स्ट्रिंग पेंट करता है।

निर्देशांक पूर्ण संख्याएँ या भिन्न हो सकते हैं। जब तक कोई [Window](./window.md) सेट न हो, वे पिक्सेल में मापे जाते हैं; Window सेट होने पर वे उसी की इकाइयों में होते हैं।

### उदाहरण

    color grey
    rect 0,0,graphwidth,graphheight
    color red
    font "Times New Roman",18,50
    text 10,100,"This is Times New Roman"
    color darkgreen
    font "Tahoma",28,100
    text 10,200,"This is BOLD!"

यह बनाता है:\
![fonttext.png](@site/static/img/wiki/en/fonttext.png)

### यह भी देखें

[Font](./font.md), [Text](./text.md), [TextHeight](./textheight.md), [TextWidth](./textwidth.md), [Window](./window.md)

### इतिहास

|       |                |
|-------|----------------|
| 0.9.4 | इस संस्करण में नया |
