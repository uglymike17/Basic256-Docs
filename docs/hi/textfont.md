---
title: "TextFont"
sidebar_label: "TextFont"
---

## TextFont (स्टेटमेंट)

### प्रारूप

**textfont** [फ़ॉन्ट_नाम](./stringexpressions.md)\
**textfont** [फ़ॉन्ट_नाम](./stringexpressions.md), [पॉइंट_में_फ़ॉन्ट_आकार](./floatexpressions.md)\
**textfont** [फ़ॉन्ट_नाम](./stringexpressions.md), [पॉइंट_में_फ़ॉन्ट_आकार](./floatexpressions.md), [फ़ॉन्ट_मोटाई](./floatexpressions.md)\
**textfont** [फ़ॉन्ट_नाम](./stringexpressions.md), [पॉइंट_में_फ़ॉन्ट_आकार](./floatexpressions.md), [फ़ॉन्ट_मोटाई](./floatexpressions.md), [तिरछा](./booleanexpressions.md)

ऊपर का कोई भी रूप आर्ग्युमेंट कोष्ठकों में रखकर भी लिखा जा सकता है।

### विवरण

टेक्स्ट आउटपुट विंडो में [Print](./print.md) जिस फ़ॉन्ट से लिखता है वह सेट करता है। आर्ग्युमेंट वही हैं जो ग्राफ़िक्स [Font](./font.md) स्टेटमेंट लेता है।

आकार पॉइंट (1/72 इंच) में है। मोटाई 1 से 100 तक है -- Light लगभग 25, Normal 50 और Bold 75। चौथा आर्ग्युमेंट तिरछे अक्षरों के लिए सत्य होता है। छोड़े गए आर्ग्युमेंट अपने सामान्य मान रखते हैं।

**textfont ""** -- खाली नाम -- वरीयताओं में चुने फ़ॉन्ट पर लौटता है, जिससे विंडो शुरू होती है।

[Cls](./cls.md) फ़ॉन्ट बनाए रखता है, और प्रोग्राम शुरू होने पर फ़ॉन्ट वरीयताओं वाले पर लौट आता है।

:::warning
**textfont "monospace" Windows पर काम नहीं करता।** वहाँ सामान्य फ़ैमिली नाम हल नहीं होते और उसकी जगह एक *आनुपातिक* (proportional) फ़ॉन्ट मिलता है, इसलिए `iiii` और `MMMM` अलग चौड़ाई के निकलते हैं और कुछ संरेखित नहीं होता। किसी असली फ़ैमिली का नाम लेकर माँगें: **"Courier New"** Windows और macOS पर मौजूद है और Linux पर स्थिर-चौड़ाई वाले फ़ॉन्ट पर मैप होता है।
:::

:::note
सामान्य टेक्स्ट विंडो में एक स्तंभ एक *अक्षर* है, इसलिए स्तंभ संरेखित करने या [Locate](./locate.md) से बॉक्स बनाने के लिए स्थिर-चौड़ाई वाला फ़ॉन्ट चाहिए। [TextScreen](./textscreen.md) यह समस्या पूरी तरह हटा देता है -- तय स्क्रीन पर अक्षर एक ग्रिड पर रखे जाते हैं चाहे कोई भी फ़ॉन्ट चुना हो, और तब **textfont** केवल फ़ैमिली, मोटाई और झुकाव तय करता है; उसका आकार अनदेखा होता है क्योंकि केवल एक आकार फ़िट होता है।
:::

### उदाहरण

    textfont "Courier New", 12
    print "fixed width, so these line up:"
    print "iiii MMMM"
    print "MMMM iiii"
    print

    textfont "Times New Roman", 16, 75
    print "bold serif at 16 point"

    textfont "Courier New", 12, 50, true
    print "italic again"

    textfont ""
    print "and back to the font set in Preferences"

### यह भी देखें

[Cls](./cls.md), [Font](./font.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextChar](./textchar.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### इतिहास

|         |                |
|---------|----------------|
| 2.3     | इस संस्करण में नया |
