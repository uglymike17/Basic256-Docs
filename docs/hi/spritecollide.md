---
title: "Spritecollide"
sidebar_label: "Spritecollide"
---

## Spritecollide (फ़ंक्शन)

### प्रारूप

**spritecollide** ( *स्प्राइट_संख्या*, *स्प्राइट_संख्या* )\
**spritecollide** ( *स्प्राइट_संख्या*, *स्प्राइट_संख्या*, [सटीक](./booleanexpressions.md) )

[बूलियन_व्यंजक](./booleanexpressions.md) लौटाता है

### विवरण

अगर दो स्प्राइट टकरा रहे हैं तो फ़ंक्शन सत्य लौटाता है।

तीसरे आर्ग्युमेंट के बिना, या *सटीक* असत्य होने पर, हर स्प्राइट को उसकी पूरी इमेज का आयत माना जाता है, पारदर्शी हिस्सों समेत। [Spriteplace](./spriteplace.md) या [Spritemove](./spritemove.md) से पैमाना बदले या घुमाए गए स्प्राइट को उसका बदला हुआ और घुमाया हुआ आयत माना जाता है। यह तेज़ है, पर गोल या अनियमित आकार वाले स्प्राइटों के लिए यह दिखने वाले आकारों के छूने से पहले ही टक्कर बता सकता है।

*सटीक* सत्य होने पर फ़ंक्शन तभी सत्य लौटाता है जब एक स्प्राइट का कोई अपारदर्शी पिक्सेल दूसरे के किसी अपारदर्शी पिक्सेल पर पड़ता हो। यह धीमा है, इसलिए प्रोग्राम पहले आयतों की जाँच कर सकता है और उनके ओवरलैप होने पर ही सटीक जाँच कर सकता है।

छिपा हुआ स्प्राइट कभी किसी से नहीं टकराता। किसी स्प्राइट संख्या की अपने आप से तुलना हमेशा सत्य लौटाती है।

### उदाहरण

    # दो त्रिभुज जिनके बॉक्स ओवरलैप करते हैं पर आकार नहीं छूते
    spritedim 2
    color red
    spritepoly 0, {0, 0, 60, 0, 0, 60}
    color blue
    spritepoly 1, {60, 0, 60, 60, 0, 60}
    spriteplace 0, 200, 250
    spriteplace 1, 250, 250
    spriteshow 0
    spriteshow 1
    print spritecollide(0, 1)
    print spritecollide(0, 1, true)
    spritemove 1, -30, -30
    print spritecollide(0, 1, true)

यह छापेगा:

    1
    0
    1

### यह भी देखें

[Spritecollide](./spritecollide.md), [Spritedim](./spritedim.md), [Spriteh](./spriteh.md), [Spritehide](./spritehide.md), [Spriteload](./spriteload.md), [Spritemove](./spritemove.md), [Spriteo](./spriteo.md), [Spritepoly](./spritepoly.md), [Spriteplace](./spriteplace.md), [Spriter](./spriter.md), [Sprites](./sprites.md), [Spriteshow](./spriteshow.md), [Spriteslice](./spriteslice.md), [Spritetext](./spritetext.md), [Spritev](./spritev.md), [Spritew](./spritew.md), [Spritex](./spritex.md), [Spritey](./spritey.md)

### इतिहास

|        |                |
|--------|----------------|
| 0.9.6n | इस संस्करण में नया |
