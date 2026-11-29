---
title: "Printeron"
sidebar_label: "Printeron"
---

## PrinterOn (स्टेटमेंट)

### प्रारूप

**printeron**\
**printer on**

### विवरण

प्रिंटिंग चालू करता है। प्रिंटिंग चालू होने पर ग्राफ़िक्स कमांड [Arc](./arc.md), [Chord](./chord.md), [Circle](./circle.md), [Color](./color.md), [Imgload](./imgload.md), [Line](./line.md), [PenWidth](./penwidth.md), [Pie](./pie.md), [Plot](./plot.md), [Poly](./poly.md), [Rect](./rect.md), [Stamp](./stamp.md) और [Text](./text.md) स्क्रीन के ग्राफ़िक्स क्षेत्र के बजाय प्रिंटर पेज पर बनाते हैं। [Graphheight](./graphheight.md), [Graphwidth](./graphwidth.md), [TextHeight](./textheight.md) और [TextWidth](./textwidth.md) भी प्रिंटर के ग्राफ़िकल पेज की जानकारी देते हैं।

प्रिंटर पेज तैयार होने पर [printeroff](./printeroff.md) स्टेटमेंट प्रिंट दस्तावेज़ को चुने गए प्रिंटर या PDF फ़ाइल को भेजता है। उपकरण और उसके विकल्प संपादन > वरीयताएँ के प्रिंटिंग टैब में सेट होते हैं।

### उदाहरण

    printer on
    font "Arial", 20, 50
    for l = 0 to 10
       text 0,l*textheight(), "line " + l
    next l
    printer off

### यह भी देखें

[Printercancel](./printercancel.md), [Printeroff](./printeroff.md), [Printeron](./printeron.md), [Printerpage](./printerpage.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.9.70 | इस संस्करण में नया |
