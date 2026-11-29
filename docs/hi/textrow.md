---
title: "TextRow"
sidebar_label: "TextRow"
---

## TextRow (फ़ंक्शन)

### प्रारूप

**textrow**\
**textrow** ( )

### विवरण

वह पंक्ति लौटाता है जिसमें अगला [Print](./print.md) लिखेगा, शून्य से गिनकर।

[TextCol](./textcol.md) की तरह, यह बताता है कि *प्रोग्राम* कहाँ छापने वाला है, यह नहीं कि आपने विंडो में कहाँ क्लिक किया हो, इसलिए

    locate textcol, textrow

कर्सर को ठीक वहीं छोड़ता है जहाँ वह पहले से था।

सामान्य टेक्स्ट विंडो में विंडो भरने के साथ पंक्ति संख्या बढ़ती है, और एक पंक्ति एक छपी हुई पंक्ति है -- जो बिना सेमीकोलन के ख़त्म होने वाले [Print](./print.md) से मिलती है -- चौड़ाई में फ़िट करने के लिए लपेटी गई पंक्ति नहीं। इसलिए शब्द-लपेटना चालू हो या न हो, संख्या का अर्थ एक ही रहता है।

[TextScreen](./textscreen.md) से तय विंडो में पंक्ति कभी स्क्रीन की ऊँचाई से एक कम से अधिक नहीं हो सकती। स्क्रीन भर जाने पर यह आख़िरी पंक्ति पर रहती है और स्क्रीन उसके नीचे ऊपर की ओर स्क्रॉल होती है।

### उदाहरण

    textfont "Courier New", 12
    cls

    print "line one"
    print "line two"
    print "the next print will go on row " + textrow

    locate 0, 10
    print "after locate 0,10 textrow is " + textrow

    # एक जगह नोट करें, दूर जाएँ, और फिर वहीं लौटें
    c = textcol
    r = textrow
    locate 0, 15
    print "away down here";
    locate c, r
    print "...back where we were"

### यह भी देखें

[Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextScreen](./textscreen.md)

### इतिहास

|         |                |
|---------|----------------|
| 2.3     | इस संस्करण में नया |
