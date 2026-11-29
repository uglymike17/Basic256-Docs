---
title: "TextBackground"
sidebar_label: "TextBackground"
---

## TextBackground (स्टेटमेंट)

### प्रारूप

**textbackground** color\
**textbackground** ( color )\
**textbackground**

### विवरण

अक्षरों के पीछे की पट्टी के बजाय **पूरी** टेक्स्ट आउटपुट विंडो को रंगता है।

रंग ठीक उसी तरह दिया जाता है जैसे ग्राफ़िक्स [Color](./color.md) स्टेटमेंट को: रंग स्थिरांक, पूर्णांक ARGB मान, [Rgb](./rgb.md) फ़ंक्शन, स्ट्रिंग में SVG रंग नाम, या "\#" से शुरू होने वाली हेक्साडेसिमल अंकों की स्ट्रिंग।

इसी से पुराने कंसोल का रूप फिर बनता है -- गहरे हरे पर सफ़ेद, काले पर एम्बर, नारंगी पर सफ़ेद। जिन पंक्तियों में कुछ नहीं छपा वे भी रंगी जाती हैं, और टेक्स्ट कर्सर टेक्स्ट रंग का अनुसरण करता है ताकि वह गहरे रंग पर भी दिखे।

अकेले **textbackground**, बिना किसी रंग के, विंडो को थीम को वापस सौंप देता है।

दो-आर्ग्युमेंट वाले [TextColor](./textcolor.md) से अंतर साफ़ समझ लेना ठीक है:

    textcolor "white", "darkblue"     # केवल अक्षरों के पीछे नीली पट्टी
    textbackground "darkblue"         # पूरी विंडो नीली

[Cls](./cls.md) टेक्स्ट साफ़ करता है और रंग बनाए रखता है, इसलिए प्रोग्राम दोबारा अपनी पसंद बताए बिना जितनी बार चाहे स्क्रीन साफ़ कर सकता है। प्रोग्राम शुरू होते ही विंडो थीम पर लौट आती है, इसलिए कोई प्रोग्राम अगले प्रोग्राम को ऐसी विंडो नहीं सौंप सकता जिसमें टेक्स्ट दिखाई न दे।

### उदाहरण

    textbackground rgb(0,40,0)
    textcolor rgb(120,255,120)
    textfont "Courier New", 14
    cls

    print "BASIC-256 TERMINAL"
    print "=================="
    print
    print "the whole window is green on black,"
    print "including the rows nothing was printed to."
    print
    print "cls keeps the colours."

### यह भी देखें

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### इतिहास

|         |                |
|---------|----------------|
| 2.3     | इस संस्करण में नया |
