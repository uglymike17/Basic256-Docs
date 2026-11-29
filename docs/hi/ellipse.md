---
title: "Ellipse"
sidebar_label: "Ellipse"
---

## Ellipse (स्टेटमेंट)

### प्रारूप

**ellipse** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चौड़ाई](./numericexpressions.md), [ऊँचाई](./numericexpressions.md)\
**ellipse** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चौड़ाई](./numericexpressions.md), [ऊँचाई](./numericexpressions.md) )

### विवरण

वर्तमान पेन और ब्रश रंगों से एक दीर्घवृत्त बनाता है। दीर्घवृत्त उस [चौड़ाई](./numericexpressions.md) x [ऊँचाई](./numericexpressions.md) पिक्सेल वाले आयत को भरता है जिसका ऊपरी बायाँ कोना [x_स्थिति](./numericexpressions.md),[y_स्थिति](./numericexpressions.md) पर है — वही घेरने वाला आयत जो [Rect](./rect.md) बनाता।

रूपरेखा वर्तमान पेन रंग और मोटाई में बनती है (देखें [PenWidth](./penwidth.md)) और अंदरूनी हिस्सा वर्तमान ब्रश रंग से भरता है (देखें [Color](./color.md))। बिना भरा दीर्घवृत्त बनाने के लिए ब्रश रंग CLEAR रखें।

जब [चौड़ाई](./numericexpressions.md) और [ऊँचाई](./numericexpressions.md) बराबर हों तो परिणाम एक वृत्त होता है। ध्यान दें कि [Circle](./circle.md) अपने केंद्र और त्रिज्या से रखा जाता है, जबकि **ellipse** घेरने वाले आयत के ऊपरी बाएँ कोने से।

निर्देशांक पूर्ण संख्याएँ या भिन्न हो सकते हैं। जब तक कोई [Window](./window.md) सेट न हो, वे पिक्सेल में मापे जाते हैं; Window सेट होने पर वे उसी की इकाइयों में होते हैं।

### उदाहरण

    clg

    color red
    ellipse 75,75,150,75

    penwidth 5
    color orange, yellow
    ellipse 120,120,200,100

    penwidth 10
    color blue, clear
    ellipse 200,200,120,60

यह बनाता है:\
![Ellipse](@site/static/img/wiki/ellipse.png)

### यह भी देखें

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [GetPenWidth](./getpenwidth.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md), [Window](./window.md)

### उपलब्धता

BASIC-256 में मौजूद था पर पहले प्रलेखित नहीं था। यहाँ [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) के स्रोत कोड से वर्णित।
