---
title: "Clickb"
sidebar_label: "Clickb"
---

## Clickb (फ़ंक्शन)

### प्रारूप

**clickb**\
**clickb** ( )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

वे माउस बटन लौटाता है जिन्हें उपयोगकर्ता ने आख़िरी बार क्लिक किया (अगर ग्राफ़िक्स आउटपुट के ऊपर)। कोई क्लिक दर्ज न हुआ हो तो 0 लौटाता है।

| लौटाए गए मान            |     |
|-------------------------|-----|
| स्थिरांक                | मान |
| MOUSEBUTTON_NONE        | 0   |
| MOUSEBUTTON_LEFT        | 1   |
| MOUSEBUTTON_RIGHT       | 2   |
| MOUSEBUTTON_CENTER      | 4   |
| MOUSEBUTTON_DOUBLECLICK | 32  |

### उदाहरण

    # पिछला कोई भी माउस क्लिक साफ़ करें
    clickclear
    # उपयोगकर्ता के क्लिक करने का इंतज़ार करें
    print "click mouse on the graphics output"
    while clickb = 0
      pause .01
    endwhile
    # दिखाएँ कि उपयोगकर्ता ने कहाँ क्लिक किया
    print "The user clicked at (" + clickx + "," + clicky + ")"

### यह भी देखें

[Clickb](./clickb.md), [Clickclear](./clickclear.md), [Clickx](./clickx.md), [Clicky](./clicky.md), [Mouseb](./mouseb.md), [Mousex](./mousex.md), [Mousey](./mousey.md),

### इतिहास

|            |                                 |
|------------|---------------------------------|
| 0.9.4d     | इस संस्करण में नया              |
| 1.99.99.58 | नाम वाले स्थिरांक जोड़े गए      |
