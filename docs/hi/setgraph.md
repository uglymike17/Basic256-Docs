---
title: "SetGraph"
sidebar_label: "SetGraph"
---

## SetGraph (स्टेटमेंट)

### प्रारूप

**setgraph** [आंतरिक_इमेज_पहचानकर्ता](./stringexpressions.md)\
**setgraph** ( [आंतरिक_इमेज_पहचानकर्ता](./stringexpressions.md) )\
**setgraph**\
**setgraph** ( )

### विवरण

सारा ग्राफ़िक्स आउटपुट मेमोरी में रखी किसी इमेज की ओर मोड़ता है, या उसे वापस ग्राफ़िक्स आउटपुट विंडो पर भेजता है।

[ImageNew](./imagenew.md), [ImageLoad](./imageload.md) या [ImageCopy](./imagecopy.md) से लौटा पहचानकर्ता देने पर, बाद का हर ड्रॉइंग स्टेटमेंट — [Plot](./plot.md), [Line](./line.md), [Rect](./rect.md), [Circle](./circle.md), [Ellipse](./ellipse.md), [Arc](./arc.md), [Chord](./chord.md), [Pie](./pie.md), [Poly](./poly.md), [Text](./text.md), [Stamp](./stamp.md), [ImageDraw](./imagedraw.md) आदि — स्क्रीन के बजाय उस इमेज पर पेंट करता है।

बिना आर्ग्युमेंट, या खाली स्ट्रिंग के साथ, ड्रॉइंग ग्राफ़िक्स आउटपुट विंडो पर लौट आती है।

जब ड्रॉइंग किसी इमेज की ओर मुड़ी हो:

- [GraphWidth](./graphwidth.md) और [GraphHeight](./graphheight.md) ग्राफ़िक्स विंडो के बजाय इमेज का आकार लौटाते हैं।
- [Clg](./clg.md) इमेज को साफ़ करता है।
- [Pixel](./pixel.md) इमेज से पढ़ता है, और [ImgSave](./imgsave.md) इमेज को सेव करता है।
- [GetSlice](./getslice.md) और [SpriteDim](./spritedim.md) अपने पिक्सेल इमेज से लेते हैं।
- [Refresh](./refresh.md) और [FastGraphics](./fastgraphics.md) का कोई असर नहीं होता, क्योंकि स्क्रीन पर कुछ नहीं बन रहा।

जिस इमेज पर इस समय बनाया जा रहा है उसे [Unload](./unload.md) करने पर ड्रॉइंग अपने-आप ग्राफ़िक्स आउटपुट विंडो पर लौट आती है।

### त्रुटियाँ

अगर मान इमेज पहचानकर्ता है पर ऐसी कोई इमेज लोड नहीं है, तो ERROR_IMAGERESOURCE आती है और ड्रॉइंग ग्राफ़िक्स आउटपुट विंडो पर लौट आती है। अगर मान इमेज पहचानकर्ता है ही नहीं, तो ERROR_INVALIDRESOURCE आती है और वर्तमान ड्रॉइंग लक्ष्य नहीं बदलता। देखें [त्रुटि कोड](./errorcodes.md)।

### उदाहरण

    graphsize 300,300
    clg

    color blue
    circle 50,50,50

    # विंडो का ऊपरी बायाँ कोना मेमोरी में कॉपी करें
    i = imagecopy(0,0,100,100)

    # स्क्रीन पर नहीं, प्रति पर बनाएँ
    setgraph i
    color red
    rect 0,0,20,20

    # ड्रॉइंग वापस स्क्रीन पर भेजें
    setgraph
    color green
    rect 0,150,150,150

    # बदली हुई प्रति हरे वर्ग के ऊपर रखें
    imagedraw i, 0, 150
    refresh
    unload i

### यह भी देखें

[Clg](./clg.md), [GraphHeight](./graphheight.md), [GraphWidth](./graphwidth.md), [ImageCopy](./imagecopy.md), [ImageDraw](./imagedraw.md), [ImageLoad](./imageload.md), [ImageNew](./imagenew.md), [ImgSave](./imgsave.md), [Pixel](./pixel.md), [Unload](./unload.md)

### उपलब्धता

BASIC-256 2.0 में Image\* स्टेटमेंटों के साथ मौजूद था, पर पहले प्रलेखित नहीं था। यहाँ [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) के स्रोत कोड से वर्णित।
