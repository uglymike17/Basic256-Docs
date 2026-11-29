---
title: "TextChar"
sidebar_label: "TextChar"
---

## TextChar (फ़ंक्शन)

### प्रारूप

**textchar** ( [स्तंभ](./integerexpressions.md), [पंक्ति](./integerexpressions.md) )

### विवरण

अक्षर स्क्रीन के किसी खाने में खड़ा अकेला अक्षर स्ट्रिंग के रूप में लौटाता है। स्तंभ और पंक्तियाँ [Locate](./locate.md) की तरह ही शून्य से गिनी जाती हैं।

इसी से प्रोग्राम पहले से बनी चीज़ वापस पढ़ता है -- उस खेल के लिए उपयोगी जिसे जानना है कि जिस खाने में वह जाने वाला है उसमें क्या है, और यह ZX Spectrum पर `SCREEN$` या Commodore 64 पर स्क्रीन मेमोरी पढ़ने जैसा ही विचार है। जिस खाने में कुछ नहीं छपा उसमें स्पेस होता है।

जब पढ़ने को कुछ न हो तो **खाली स्ट्रिंग** लौटती है:

- जब स्तंभ या पंक्ति स्क्रीन के किनारे से बाहर हो;
- जब विंडो तय स्क्रीन न हो, यानी जब [TextScreen](./textscreen.md) इस्तेमाल न हुआ हो, क्योंकि सामान्य स्क्रॉल होने वाली विंडो में पढ़ने को खाने नहीं होते;
- जब प्रोग्राम `--silent` के साथ चल रहा हो, जिसमें कोई विंडो ही नहीं होती।

**textchar** स्क्रीन को वैसा पढ़ता है जैसी वह *अभी* है। स्क्रीन के स्क्रॉल होने के बाद यह बताता है कि खाने में क्या आ गया, वह नहीं जो पहले वहाँ छपा था।

### उदाहरण

    textscreen 20, 8
    textcolor rgb(255,220,0)

    locate 4, 2
    print "HELLO";

    print
    textcolor rgb(0,255,128)
    locate 0, 4
    print "the square at 4,2 holds [" + textchar(4,2) + "]"
    print "the square at 8,2 holds [" + textchar(8,2) + "]"
    print "a square that was never printed to holds [" + textchar(0,7) + "]"
    print "off the screen gives [" + textchar(99,99) + "]"

यह छापेगा:

    the square at 4,2 holds [H]
    the square at 8,2 holds [O]
    a square that was never printed to holds [ ]
    off the screen gives []

पूरी पंक्ति वापस पढ़ना स्तंभों पर एक लूप है:

    row$ = ""
    for c = 0 to 19
       row$ = row$ + textchar(c, 2)
    next c
    print "row 2 reads: " + row$

### यह भी देखें

[Chr](./chr.md), [Locate](./locate.md), [Print](./print.md), [TextBackground](./textbackground.md), [TextCol](./textcol.md), [TextColor](./textcolor.md), [TextFont](./textfont.md), [TextRow](./textrow.md), [TextScreen](./textscreen.md)

### इतिहास

|         |                |
|---------|----------------|
| 2.3     | इस संस्करण में नया |
