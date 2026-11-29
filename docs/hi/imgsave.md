---
title: "Imgsave"
sidebar_label: "Imgsave"
---

## ImgSave

### प्रारूप

**imgsave** [फ़ाइल_नाम](./stringexpressions.md)\
**imgsave** ( [फ़ाइल_नाम](./stringexpressions.md) )\
**imgsave** [फ़ाइल_नाम](./stringexpressions.md), [इमेज_प्रकार](./stringexpressions.md)\
**imgsave** ( [फ़ाइल_नाम](./stringexpressions.md), [इमेज_प्रकार](./stringexpressions.md) )

### विवरण

वर्तमान ग्राफ़िक्स आउटपुट विंडो को एक इमेज फ़ाइल में सेव करता है।\
डिफ़ॉल्ट रूप से इमेज Portable Network Graphics (PNG) फ़ाइल के रूप में सेव होती है। चाहें तो इमेज प्रकार “BMP”, “JPG”, “JPEG” या “PNG” दे सकते हैं।

| लौटाए गए मान  |       |
|---------------|-------|
| स्थिरांक      | मान   |
| IMAGETYPE_BMP | “BMP” |
| IMAGETYPE_JPG | “JPG” |
| IMAGETYPE_PNG | “PNG” |

कभी-कभी इमेज वहाँ “काले” भराव के साथ सेव होती है जहाँ स्क्रीन पर कुछ बनाया नहीं गया था। ऐसा इसलिए होता है कि [CLG](./clg.md) स्टेटमेंट पृष्ठभूमि को “clear” (पारदर्शी) रंग पर सेट करता है। इमेज सेव होते समय पारदर्शिता काले में बदल जाती है। अपना CLG स्टेटमेंट ऐसे बदलें:

    clg white

### उदाहरण

    clg white
    for t = 0 to 100
       color rand()*256, rand()* 256, rand()*256
       rect rand()*graphwidth, rand()*graphheight,rand()*graphwidth, rand()*graphheight
    next t
    imgsave "testimgsave1.png"
    imgsave "testimgsave2.jpg", "jpg"

### अनुमतियाँ

लिखी जा रही फ़ाइल जाँची जाती है। प्रोग्राम के अपने फ़ोल्डर में, या उसके नीचे, सेव करना बिना पूछे
होता है; कंप्यूटर पर कहीं और सेव करने के लिए उपयोगकर्ता से अनुमति माँगी जाती है, और अनुमति न
मिलने पर स्टेटमेंट `ERROR_PERMISSION` के साथ विफल होता है। देखें [फ़ाइल और फ़ोल्डर अनुमतियाँ](./filepermissions.md)।

### यह भी देखें

[Imgload](./imgload.md), [Imgsave](./imgsave.md)

### इतिहास

|            |                                 |
|------------|---------------------------------|
| 0.9.6.45   | इस संस्करण में नया              |
| 1.99.99.58 | नाम वाले स्थिरांक जोड़े गए      |
