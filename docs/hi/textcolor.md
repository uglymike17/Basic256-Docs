---
title: "TextColor"
sidebar_label: "TextColor"
---

## TextColor (स्टेटमेंट)

### प्रारूप

**textcolor** रंग\
**textcolor** ( रंग )\
**textcolor** टेक्स्ट_रंग, पृष्ठभूमि_रंग\
**textcolor** ( टेक्स्ट_रंग, पृष्ठभूमि_रंग )\
**textcolor**

### विवरण

टेक्स्ट आउटपुट विंडो में [Print](./print.md) किस रंग में लिखे, यह सेट करता है।

रंग ठीक उसी तरह दिए जाते हैं जैसे ग्राफ़िक्स [Color](./color.md) स्टेटमेंट को: रंग स्थिरांक, पूर्णांक ARGB मान, [Rgb](./rgb.md) फ़ंक्शन, स्ट्रिंग में SVG रंग नाम, या "\#" से शुरू होने वाली हेक्साडेसिमल अंकों की स्ट्रिंग। इसलिए **textcolor** "yellow", "blue" जैसा पढ़ा जाता है वैसा ही काम करता है।

दो आर्ग्युमेंट के साथ दूसरा रंग **अक्षरों के पीछे** पेंट होता है, केवल टेक्स्ट जितनी चौड़ी पट्टी में। एक आर्ग्युमेंट के साथ पहले सेट की गई पृष्ठभूमि फिर साफ़ हो जाती है, और अक्षर उनके पीछे जो कुछ है उस पर बनते हैं।

अक्षरों के पीछे की पट्टी के बजाय *पूरी* विंडो रंगने के लिए [TextBackground](./textbackground.md) इस्तेमाल करें।

स्क्रीन पर पहले से मौजूद टेक्स्ट उसी रंग में रहता है जिसमें वह लिखा गया था -- **textcolor** उसके बाद छपने वाली चीज़ों पर लागू होता है, पहले से मौजूद पर नहीं।

[Cls](./cls.md) टेक्स्ट साफ़ करता है और रंग **बनाए रखता** है, जैसा कंसोल हमेशा करता था, इसलिए प्रोग्राम दोबारा अपनी पसंद बताए बिना जितनी बार चाहे स्क्रीन साफ़ कर सकता है। प्रोग्राम शुरू होते ही सब कुछ सामान्य हो जाता है, इसलिए कोई प्रोग्राम अगले प्रोग्राम को ऐसी विंडो नहीं सौंप सकता जिसमें टेक्स्ट दिखाई न दे।

जो प्रोग्राम कभी **textcolor** नहीं बुलाता वह सामान्य टेक्स्ट रंग में छापता है, जो हल्की या गहरी थीम का अनुसरण करता है।

अकेला **textcolor**, बिना किसी आर्ग्युमेंट के, रंग को उसी थीम को लौटा देता है -- हल्की थीम पर काला और गहरी पर सफ़ेद -- और साथ में कोई भी पृष्ठभूमि साफ़ कर देता है। यह अकेले लिखे [TextBackground](./textbackground.md) का जोड़ीदार है, और प्रोग्राम को इसी से ख़त्म करना चाहिए: `black` जैसे रंग का नाम दोनों में से केवल एक थीम पर ठीक लगता है, और दूसरी पर दिखाई नहीं देगा।

### उदाहरण

    textcolor rgb(255,220,0), rgb(20,20,90)
    print " a yellow warning on navy "
    textcolor rgb(255,220,0)
    print "the background is cleared again by the one argument form"

    textcolor "white", "darkred"
    print " names work too "

    textcolor rgb(120,200,255)
    print "and the text already printed keeps its own colours"

    textcolor
    print "and this line is back to the theme's own colour"

### यह भी देखें

[Cls](./cls.md), [Color](./color.md), [Locate](./locate.md), [Print](./print.md), [Rgb](./rgb.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### इतिहास

|         |                |
|---------|----------------|
| 2.3     | इस संस्करण में नया |
