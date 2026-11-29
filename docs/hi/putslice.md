---
title: "Putslice"
sidebar_label: "Putslice"
---

## PutSlice (स्टेटमेंट)

### प्रारूप

**putslice** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चर\[](./arrays.md)\]\
**putslice** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चर\[](./arrays.md)\] )\
**putslice** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**putslice** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )

### विवरण

स्लाइस ऐरे में रखे ग्राफ़िक्स को स्क्रीन पर x,y पर रखता है, जो पेंट होने वाली जगह का ऊपरी बायाँ कोना है।

जब तक कोई [Window](./window.md) सेट न हो, निर्देशांक पिक्सेल में मापे जाते हैं; Window सेट होने पर उसी की इकाइयों में, ठीक [Pixel](./pixel.md) की तरह।

स्लाइस ख़ुद हमेशा पिक्सेलों की संख्या जितना चौड़ा और ऊँचा होता है। Window उसका कोना तय करता है पर उसे बड़ा या छोटा नहीं करता, इसलिए **putslice** x, y, [getslice](./getslice.md)(x, y, w, h) हर पिक्सेल को ठीक वहीं लौटा देता है जहाँ से वह आया, चाहे Window सेट हो या न हो।

### यह भी देखें

[GetSlice](./getslice.md), [Pixel](./pixel.md), [PutSlice](./putslice.md), [Window](./window.md)

### इतिहास

|  |  |
|----|----|
| 0.9.6b | इस संस्करण में नया |
| 1.99.99.65 | डेटा की स्ट्रिंग से दो-आयामी ऐरे में बदला गया। पारदर्शिता रंग विकल्प हटाया गया। |
| 1.99.99.72 | ऐरे चर देते समय ज़रूरी \[\] जोड़ा गया |
| 2.3 | कोना [Window](./window.md) की इकाइयों में दिया जा सकता है |
