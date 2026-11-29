---
title: "Explodex"
sidebar_label: "Explodex"
---

## Explodex (फ़ंक्शन)

### प्रारूप

चर = **explodex** ( [स्ट्रिंग_व्यंजक](./stringexpressions.md) , [रेगुलर_एक्सप्रेशन](./regularexpressions.md) )

स्ट्रिंगों की एक [सूची](./lists.md) लौटाता है, जिसे किसी [चर](./variables.md) को देना होगा या जहाँ सूची चलती है वहाँ इस्तेमाल करना होगा।

### विवरण

[स्ट्रिंग_व्यंजक](./stringexpressions.md) को वहाँ-वहाँ छोटी स्ट्रिंगों में बाँटता है जहाँ [रेगुलर_एक्सप्रेशन](./regularexpressions.md) मेल खाता है। छोटी स्ट्रिंगें असाइनमेंट स्टेटमेंट में दिए ऐरे में रखी जाती हैं। ऐरे का आकार ठीक उतना बदल दिया जाता है जितने में सारी छोटी स्ट्रिंगें आ जाएँ। EXPLODE के विपरीत, EXPLODEX ख़ास बदलावों (छोटे-बड़े अक्षर, वर्तनी आदि) को अनदेखा करने देता है; नीचे का उदाहरण ”\[Aa\]\[Nn\]\[Dd\]” देखें।

अगर रेगुलर एक्सप्रेशन में कोष्ठकों वाले कैप्चरिंग समूह हैं, तो लौटाए गए ऐरे के सूचकांक 0 पर रेगुलर एक्सप्रेशन से मेल खाने वाली पूरी स्ट्रिंग होगी और उसके बाद के तत्वों में हर कैप्चर किया गया समूह।

### उदाहरण

    # regex //[,]* // पर बाँटें
    a$ = "We all live in a yellow submarine, yellow submarine, yellow, submarine."
    w$ = explodex(a$,"[,]* ")
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # regex //[Aa][Nn][Dd]// पर बाँटें
    a$="1 and 2 AND 3 and 5 aND 99 AND 8.88 aNd 6.45"
    n = explodex(a$,"[Aa][Nn][Dd]")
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
    w$[6]=submarine
    w$[7]=yellow
    w$[8]=submarine
    w$[9]=yellow
    w$[10]=submarine.
    n[0]=1
    n[1]=2
    n[2]=3
    n[3]=5
    n[4]=99
    n[5]=8.88
    n[6]=6.45

### टिप्पणियाँ

डिफ़ॉल्ट रूप से रेगुलर एक्सप्रेशन “लालची” (greedy) होते हैं। यह व्यवहार [RegexMinimal](./regexminimal.md) स्टेटमेंट से बदला जा सकता है।

### यह भी देखें

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### इतिहास

|            |                                                           |
|------------|-----------------------------------------------------------|
| 0.9.6.56   | इस संस्करण में नया                                        |
| 1.99.99.9  | रेगुलर एक्सप्रेशन कैप्चरिंग जोड़ी गई                      |
| 1.99.99.55 | explode अब हर उस जगह इस्तेमाल हो सकता है जहाँ सूची चलती है |
