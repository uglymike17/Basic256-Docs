---
title: "Spritepoly"
sidebar_label: "Spritepoly"
---

## Spritepoly (स्टेटमेंट)

### प्रारूप

**spritepoly** *स्प्राइट_संख्या*, [चर\[](./arrays.md)\]\
**spritepoly** ( *स्प्राइट_संख्या*, [चर\[](./arrays.md)\] )\
**spritepoly** *स्प्राइट_संख्या*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md)\
**spritepoly** ( *स्प्राइट_संख्या*, [{ x1, y1, x2, y2, x3, y3 ... }](./lists.md) )\
**spritepoly** *स्प्राइट_संख्या*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md)\
**spritepoly** ( *स्प्राइट_संख्या*, [{ {x1, y1}, {x2, y2}, {x3, y3} ... }](./lists.md) )

### विवरण

बहुभुज को दर्शाने वाले बिंदुओं की सूची से एक स्प्राइट बनाता है। बहुभुज की भुजाएँ ऐरे में रखे मानों से तय होती हैं, जो क्रम से x,y जोड़ों में रखे होने चाहिए। एक-आयामी ऐरे की लंबाई/2, या दो-आयामी ऐरे की पंक्तियों की संख्या, बिंदुओं की संख्या तय करती है।

बहुभुज आपके लिए स्प्राइट के ऊपरी बाएँ कोने में खिसका दिया जाता है, इसलिए इससे फ़र्क़ नहीं पड़ता कि वह कहाँ बनाया गया — ऋणात्मक निर्देशांक भी ठीक हैं। स्प्राइट ठीक इतना बड़ा बनता है कि उसमें बहुभुज और उसे बनाने वाली [penwidth](./penwidth.md) आ जाए, क्योंकि रेखा की आधी मोटाई उसकी रूपरेखा वाली आकृति के बाहर पड़ती है।

एक-आयामी ऐरे और सूचियों में कम से कम छह मान और सम संख्या में मान होने चाहिए। दो-आयामी ऐरे में 3 या अधिक पंक्तियाँ हो सकती हैं पर दो स्तंभ होने चाहिए।

### उदाहरण

    # एक तीर बनाएँ जो घूमता है और माउस का पीछा करता है
    spritedim 1
    color darkblue, blue
    penwidth 2
    spritepoly 0, {15,0, 30,10, 25,10, 25,30, 5,30, 5,10, 0,10}

    color grey
    rect 0,0,500,500
    spriteshow 0
    s = 1
    ds = .1
    r = 0
    while true
       spriteplace 0, mousex, mousey, s, r
       r = r + .1
       if s > 5 or s < 1 then ds = ds * -1
       s = s + ds
       pause .1
    end while

### यह भी देखें

[Poly](./poly.md), [Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### इतिहास

|            |                                                      |
|------------|------------------------------------------------------|
| 0.9.9.70   | इस संस्करण में नया                                   |
| 1.99.99.55 | दो-आयामी सूची समर्थन जोड़ा गया                       |
| 1.99.99.72 | ऐरे चर देते समय ज़रूरी \[\] जोड़ा गया                |
| 2.1.2      | बहुभुज अब कहीं भी बनाया जाए सही जगह रखा जाता है, और स्प्राइट पेन की चौड़ाई का ध्यान रखता है |
