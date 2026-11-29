---
title: "Explode"
sidebar_label: "Explode"
---

## Explode (फ़ंक्शन)

### प्रारूप

चर = **explode** ( [स्ट्रिंग_व्यंजक](./stringexpressions.md) , [विभाजक_व्यंजक](./stringexpressions.md) )\
चर = **explode** ( [स्ट्रिंग_व्यंजक](./stringexpressions.md) , [विभाजक_व्यंजक](./stringexpressions.md) , [बूलियन_व्यंजक](./booleanexpressions.md) )\
स्ट्रिंगों की एक [सूची](./lists.md) लौटाता है। आम तौर पर यह फ़ंक्शन ऐरे बनाने के लिए इस्तेमाल होता है।

### विवरण

[स्ट्रिंग_व्यंजक](./stringexpressions.md) को वहाँ-वहाँ छोटी स्ट्रिंगों में बाँटता है जहाँ [विभाजक_व्यंजक](./stringexpressions.md) आता है।

आप एक वैकल्पिक बूलियन मान भी दे सकते हैं, ताकि खोज छोटे और बड़े अक्षरों को एक जैसा माने।

### उदाहरण

    # स्पेस पर बाँटें
    a$ = "We all live in a yellow submarine."
    print a$
    w$ = explode(a$," ")
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # A या a पर बाँटें
    a$ = "klj;lkjalkjAlkj;"
    print a$
    w$ = explode(a$,"A",true)
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # संख्याओं को कॉमा पर बाँटें
    a$="1,2,3,77,foo,9.987,6.45"
    print a$
    n = explode(a$,",")
    for t = 0 to n[?]-1
       print "n["+t+"]=" + n[t]
    next t

यह दिखाएगा:

    We all live in a yellow submarine.
    w$[0]=We
    w$[1]=all
    w$[2]=live
    w$[3]=in
    w$[4]=a
    w$[5]=yellow
    w$[6]=submarine.
    klj;lkjalkjAlkj;
    w$[0]=klj;lkj
    w$[1]=lkj
    w$[2]=lkj;
    1,2,3,77,foo,9.987,6.45
    n[0]=1
    n[1]=2
    n[2]=3
    n[3]=77
    n[4]=foo
    n[5]=9.987
    n[6]=6.45

### यह भी देखें

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### इतिहास

|            |                                                           |
|------------|-----------------------------------------------------------|
| 0.9.6.55   | इस संस्करण में नया                                        |
| 1.99.99.55 | explode अब हर उस जगह इस्तेमाल हो सकता है जहाँ सूची चलती है |
