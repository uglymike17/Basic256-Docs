---
title: "Getslice"
sidebar_label: "Getslice"
---

## GetSlice (फ़ंक्शन)

### प्रारूप

**getslice** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चौड़ाई](./numericexpressions.md), [ऊँचाई](./numericexpressions.md) )\
**getslice** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [चौड़ाई](./numericexpressions.md), [ऊँचाई](./numericexpressions.md), [परत](./sliceconstants.md) )

[मानों की सूची](./lists.md) लौटाता है

### विवरण

पैरामीटरों से तय आयत के पिक्सेलों का एक दो-आयामी ऐरे लौटाता है।

[x_स्थिति](./numericexpressions.md) और [y_स्थिति](./numericexpressions.md) आयत का ऊपरी बायाँ कोना हैं। जब तक कोई [Window](./window.md) सेट न हो, वे पिक्सेल में मापे जाते हैं; Window सेट होने पर उसी की इकाइयों में, ठीक [Pixel](./pixel.md) की तरह।

[चौड़ाई](./numericexpressions.md) और [ऊँचाई](./numericexpressions.md) हमेशा पिक्सेलों की संख्या होती हैं और Window से कभी नहीं बदलतीं, क्योंकि वे लौटने वाले ऐरे का आकार हैं। **getslice**(x, y, 10, 10) कोई भी Window सेट हो, दस गुणा दस पिक्सेल लौटाता है, ताकि [PutSlice](./putslice.md) उन्हें ठीक वैसे ही वापस रख सके।

वैकल्पिक [परत](./sliceconstants.md) बताती है कि पिक्सेल किस ग्राफ़िक्स परत से पढ़े जाएँ। ग्राफ़िक्स क्षेत्र दो परतों में बनता है -- प्रोग्राम ने [Plot](./plot.md), [Line](./line.md), [Rect](./rect.md) आदि से जो पेंट किया, और उसके ऊपर रखे स्प्राइट -- और [स्लाइस स्थिरांकों](./sliceconstants.md) में से एक उनके बीच चुनता है:

|                  |                                                                            |
|------------------|----------------------------------------------------------------------------|
| **slice_all**    | दोनों परतें, जैसी स्क्रीन पर दिखती हैं। आर्ग्युमेंट छोड़ने पर यही मिलता है। |
| **slice_paint**  | केवल प्रोग्राम का पेंट किया हुआ, बिना स्प्राइट के                          |
| **slice_sprite** | केवल स्प्राइट, उनके नीचे का पेंट पारदर्शी छोड़कर                          |

**slice_paint** [SetGraph](./setgraph.md) का अनुसरण करता है, इसलिए वह उसी इमेज को पढ़ता है जिस पर आप अभी बना रहे हैं। **slice_all** और **slice_sprite** हमेशा ग्राफ़िक्स क्षेत्र को ही पढ़ते हैं, क्योंकि स्प्राइट स्क्रीन के होते हैं, इमेज के नहीं। वे परतों को वैसा पढ़ते हैं जैसी वे आख़िरी बार दिखाई गई थीं, इसलिए [FastGraphics](./fastgraphics.md) इस्तेमाल करने वाले प्रोग्राम को इनमें से किसी को माँगने से पहले [Refresh](./refresh.md) करना चाहिए।

### उदाहरण

    clg
    color red
    plot 1,1
    color green
    plot 1,2
    color blue
    plot 2,1
    color yellow
    plot 2,2

    vals = getslice(1, 1, 2, 3)

    for rows = 0 to 2
      for cols = 0 to 1
        print "("+rows+","+cols+")="+vals[rows,cols]
      next cols
    next rows

यह दिखाएगा:

    (0,0)=-65536
    (0,1)=-16776961
    (1,0)=-16711936
    (1,1)=-256
    (2,0)=0
    (2,1)=0

### यह भी देखें

[GetSlice](./getslice.md), [Pixel](./pixel.md), [PutSlice](./putslice.md), [स्लाइस स्थिरांक](./sliceconstants.md), [SpriteSlice](./spriteslice.md), [Window](./window.md)

### इस संस्करण में नया

0.9.6b

### इतिहास

|            |                                                             |
|------------|-------------------------------------------------------------|
| 0.9.6b     | इस संस्करण में नया                                          |
| 1.99.99.65 | लौटाया गया मान पिक्सेल मानों के दो-आयामी ऐरे में बदला गया   |
| 2.3        | कोना [Window](./window.md) की इकाइयों में दिया जा सकता है   |
