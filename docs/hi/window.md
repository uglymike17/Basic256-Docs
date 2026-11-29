---
title: "Window"
sidebar_label: "Window"
---

## Window (स्टेटमेंट)

### प्रारूप

**window** [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md)\
**window** ( [x1](./numericexpressions.md), [y1](./numericexpressions.md), [x2](./numericexpressions.md), [y2](./numericexpressions.md) )\
**window**

### विवरण

ग्राफ़िक्स क्षेत्र को आपकी अपनी पसंद के निर्देशांक देता है। [x1](./numericexpressions.md),[y1](./numericexpressions.md) ड्रॉइंग क्षेत्र का ऊपरी बायाँ कोना बनता है और [x2](./numericexpressions.md),[y2](./numericexpressions.md) निचला दायाँ कोना। इसके बाद हर ड्रॉइंग स्टेटमेंट पिक्सेल के बजाय उन इकाइयों में काम करता है, इसलिए **window -1,-1,1,1** 0,0 को स्क्रीन के बीच में रखता है।

बिना आर्ग्युमेंट वाला **window** सामान्य पिक्सेल पर लौटता है। प्रोग्राम इसी स्थिति में शुरू होता है, और यह ठीक वैसे बर्ताव करता है जैसे आपने **window** 0, 0, [GraphWidth](./graphwidth.md), [GraphHeight](./graphheight.md) कहा हो।

आर्ग्युमेंट का क्रम तय करता है कि हर अक्ष किस ओर चलता है, क्योंकि y1 हमेशा ऊपर और y2 हमेशा नीचे होता है:

|                        |                                                         |
|------------------------|---------------------------------------------------------|
| **window** -1,-1,1,1   | y नीचे की ओर बढ़ता है, जैसे स्क्रीन सामान्य रूप से काम करती है |
| **window** -1,1,1,-1   | y ऊपर की ओर बढ़ता है, जैसे ग्राफ़ पेपर काम करता है           |

x के लिए भी यही सच है, इसलिए **window** 1,-1,-1,1 x को दाएँ से बाएँ चलाता है।

[Pixel](./pixel.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [ClickX](./clickx.md) और [ClickY](./clicky.md) उन्हीं इकाइयों में वापस पढ़ते हैं, इसलिए आप जो बनाया वह फिर से ढूँढ सकते हैं।

[PenWidth](./penwidth.md) और [Font](./font.md) अपने आकार पिक्सेल में रखते हैं। केवल इसलिए कि window किसी इकाई को बड़ा बनाती है, रेखा मोटी नहीं होती और अक्षर बड़े नहीं होते।

इसी कारण चित्र भी अपना आकार पिक्सेल में रखता है। [Imgload](./imgload.md), [GetSlice](./getslice.md) और [PutSlice](./putslice.md) अपनी स्थिति window इकाइयों में लेते हैं, पर इमेज या स्लाइस अपने असली आकार में पेंट होता है। चित्र को बड़ा या छोटा पेंट करने के लिए [Imgload](./imgload.md) का स्केल आर्ग्युमेंट इस्तेमाल करें।

window उसी की होती है जिस पर आप बना रहे हैं, इसलिए यह [SetGraph](./setgraph.md) के साथ किसी इमेज पर जाती है और वापस आती है। वही **window** -1,-1,1,1 एक छोटी इमेज और पूरे ग्राफ़िक्स क्षेत्र दोनों को ढकती है।

जो window ग्राफ़िक्स क्षेत्र के आकार की न हो वह आपके बनाए को खींच देती है, इसलिए [Circle](./circle.md) अंडाकार निकलता है। बिना चौड़ाई या बिना ऊँचाई वाली window एक त्रुटि है।

### उदाहरण

    graphsize 300,300
    clg
    window -1.5, 1.5, 1.5, -1.5

    color black
    line -1.5, 0, 1.5, 0
    line 0, -1.5, 0, 1.5

    color red, clear
    penwidth 2
    circle 0, 0, 1

    color blue
    penwidth 1
    for a = -1.5 to 1.5 step 0.005
       plot a, sin(a * 3) * 0.7
    next a
यह बनाता है:\
![Window](@site/static/img/wiki/window.png)

वृत्त की त्रिज्या 1 है और वक्र -1.5 से 1.5 तक चलता है, 0,0 बीच में और y ऊपर की ओर बढ़ते हुए। प्रोग्राम में किसी चीज़ को यह जानने की ज़रूरत नहीं कि ग्राफ़िक्स क्षेत्र कितने पिक्सेल चौड़ा है।

### यह भी देखें

[Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [ClickX](./clickx.md), [ClickY](./clicky.md), [Font](./font.md), [GetSlice](./getslice.md), [GraphSize](./graphsize.md), [Imgload](./imgload.md), [Line](./line.md), [MouseX](./mousex.md), [MouseY](./mousey.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Pixel](./pixel.md), [Plot](./plot.md), [Poly](./poly.md), [PutSlice](./putslice.md), [Rect](./rect.md), [SetGraph](./setgraph.md), [Stamp](./stamp.md), [Text](./text.md)

### इतिहास

|         |                                                                                                   |
|---------|---------------------------------------------------------------------------------------------------|
| 2.1.2   | इस संस्करण में नया                                                                                    |
| 2.3     | [Imgload](./imgload.md), [GetSlice](./getslice.md) और [PutSlice](./putslice.md) window का अनुसरण करते हैं |
