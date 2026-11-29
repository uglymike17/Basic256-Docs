---
title: "Color"
sidebar_label: "Color"
---

## Color (स्टेटमेंट)

### प्रारूप

**color** रंग\
**color** ( रंग )\
**color** पेन_रंग, ब्रश_रंग\
**color** ( पेन_रंग, ब्रश_रंग )

### विवरण

वर्तमान ड्रॉइंग रंग को *रंग_नाम* पर, या ((a \* 256 + r) \* 256 + g) \* 256 + b वाले ARGB मान पर सेट करता है। अगर एक ही रंग दिया जाए तो पेन और ब्रश दोनों उसी रंग पर सेट हो जाते हैं। BASIC256 में रंग तय करने के कई तरीके हैं:

1.  पहले से तय रंग स्थिरांकों में से एक (नीचे की तालिका देखें);
2.  ((a \* 256 + r) \* 256 + g) \* 256 + b से रंग तय करने वाला एक पूर्णांक,
    - a - पारदर्शिता: 0 = पारदर्शी, 255 = अपारदर्शी
    - r - लाल: 0 = बंद, 255 = पूरा
    - g - हरा: 0 = बंद, 255 = पूरा
    - b - नीला: 0 = बंद, 255 = पूरा
3.  0-255 की 3 या 4 संख्याओं वाला [rgb](./rgb.md) फ़ंक्शन, या 0-360 का ह्यू और 0-100 की 2 या 3 और संख्याओं वाला [hsv](./hsv.md) फ़ंक्शन,
4.  स्ट्रिंग के रूप में SVG रंग नाम, [जैसा W3C ने तय किया है](https://www.w3.org/TR/SVG11/types.html#ColorKeywords),
5.  या “\#” के बाद 6 या 8 हेक्साडेसिमल अंकों वाली स्ट्रिंग (“\#ff0000”, “\#a0ffffff”)

भरी हुई आकृतियाँ ([Chord](./chord.md), [Circle](./circle.md), [Pie](./pie.md), [Poly](./poly.md), [Rect](./rect.md) और [Stamp](./stamp.md)) बनाते समय आकृति की किनारी पेन रंग से और आकृति का अंदरूनी हिस्सा ब्रश रंग से भरा जाता है। बंद आकृति को न भरने के लिए ब्रश रंग CLEAR रखें।

अगर पेन और ब्रश दोनों CLEAR हैं, तो बनाए गए पिक्सेल या आकृतियाँ ग्राफ़िक्स आउटपुट क्षेत्र के पिक्सेल मिटाकर उन्हें पारदर्शी कर देती हैं। Spriteslice कमांड से स्प्राइट बनाते समय यह ख़ास तौर पर उपयोगी है।\
| रंग स्थिरांक (नाम) | ARGB मान | पूर्णांक |  |
|----|----|----|----|
| BLACK | 255, 0, 0, 0 | 4278190080 | ![Black](@site/static/img/wiki/color_black.png) |
| WHITE | 255, 255, 255, 255 | 4294967295 | ![White](@site/static/img/wiki/color_white.png) |
| RED | 255, 255, 0, 0 | 4294901760 | ![red](@site/static/img/wiki/color_red.png) |
| DARKRED | 255, 128, 0, 0 | 4286578688 | ![darkred](@site/static/img/wiki/color_darkred.png) |
| GREEN | 255, 0, 255, 0 | 4278255360 | ![green](@site/static/img/wiki/color_green.png) |
| DARKGREEN | 255, 0, 128, 0 | 4278222848 | ![darkgreen](@site/static/img/wiki/color_darkgreen.png) |
| BLUE | 255, 0, 0, 255 | 4278190335 | ![blue](@site/static/img/wiki/color_blue.png) |
| DARKBLUE | 255, 0, 0, 128 | 4278190208 | ![darkblue](@site/static/img/wiki/color_darkblue.png) |
| CYAN | 255, 0, 255, 255 | 4278255615 | ![cyan](@site/static/img/wiki/color_cyan.png) |
| DARKCYAN | 255, 0, 128, 128 | 4278222976 | ![darkcyan](@site/static/img/wiki/color_darkcyan.png) |
| PURPLE | 255, 255, 0, 255 | 4294902015 | ![purple](@site/static/img/wiki/color_purple.png) |
| DARKPURPLE | 255, 128, 0, 128 | 4286578816 | ![darkpurple](@site/static/img/wiki/color_darkpurple.png) |
| YELLOW | 255, 255, 255, 0 | 4294967040 | ![yellow](@site/static/img/wiki/color_yellow.png) |
| DARKYELLOW | 255, 128, 128 ,0 | 4286611456 | ![darkyellow](@site/static/img/wiki/color_darkyellow.png) |
| ORANGE | 255, 255, 102, 0 | 4294927872 | ![orange](@site/static/img/wiki/color_orange.png) |
| DARKORANGE | 255, 176, 61 ,0 | 4289740032 | ![darkorange](@site/static/img/wiki/color_darkorange.png) |
| GREY / GRAY | 255, 164, 164 ,164 | 4288980132 | ![grey](@site/static/img/wiki/color_grey.png) |
| DARKGREY / DARKGRAY | 255, 128, 128 ,128 | 4286611584 | ![darkgrey](@site/static/img/wiki/color_darkgrey.png) |
| CLEAR | 0, 0, 0, 0 | 0 |  |

### अप्रचलित रूप

संस्करण 0.9.9.26 में “**color** *लाल*, *नीला*, *हरा*” या “**color** ( *लाल*, *नीला*, *हरा* )” रूप अप्रचलित (deprecated) हो गया और इसके मिलने पर चेतावनी दिखती है। इसकी जगह “**color** **rgb** ( *लाल*, *नीला*, *हरा* )” लिखें।

### उदाहरण

    clg
    color rgb(128,128,128)
    rect 0,0,graphwidth, graphheight

    penwidth 5
    color green,red
    circle 100,100,50

    penwidth 1
    color rgb(255,160,160)
    circle 100,100,25

    penwidth 5
    color "firebrick","#fab856"
    rect 150,150,100,100

    color "papayawhip", "clear"
    rect 175,175,100,100

यह बनाता है:\
![Color](@site/static/img/wiki/color2.png)

### यह भी देखें

[Color](./color.md), [GetBrushColor](./getbrushcolor.md), [GetColor](./getcolor.md), [Hsv](./hsv.md), [Rgb](./rgb.md)

### इतिहास

|  |  |
|----|----|
| 0.9.5m | “COLOR r,g,b” रूप और रंग नामों का संख्यात्मक रूप जोड़ा गया |
| 0.9.9.26 | ब्रश रंग जोड़ा गया और “COLOR r,g,b” अप्रचलित हुआ। |
| 0.9.9.28 | रंग मानों में अल्फ़ा (पारदर्शिता) जोड़ी गई और रंग स्थिरांक नए ARGB मानों पर बदले गए। |
| 0.9.9.45 | मान बताए गए सूत्र के अनुसार धनात्मक संख्याओं में बदले गए। |
| 2.0.99.4 | रंगों के लिए स्ट्रिंग नाम और हेक्स मान इस्तेमाल करने की सुविधा जोड़ी गई। |
