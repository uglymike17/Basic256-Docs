---
title: "Try / Catch / EndTry"
sidebar_label: "Try / Catch / EndTry"
---

## Try / Catch / EndTry (स्टेटमेंट)

### प्रारूप

**try**\
(टैब)[स्टेटमेंट](./programsyntax.md)\
**catch**\
(टैब)[स्टेटमेंट](./programsyntax.md)\
**end try**

### विवरण

try के अंदर के [स्टेटमेंट](./programsyntax.md) चलाता है। अगर कोई रनटाइम त्रुटि या चेतावनी होती है, तो try का बाकी हिस्सा छोड़ दिया जाता है और प्रोग्राम catch के कोड पर कूद जाता है। अगर कुछ ग़लत नहीं होता, तो catch वाला हिस्सा छोड़ दिया जाता है। दोनों ही स्थितियों में प्रोग्राम **end try** के बाद जारी रहता है, जिसे **endtry** भी लिखा जा सकता है।

- try से बुलाए गए किसी [Subroutine](./subroutine.md) या [Function](./function.md) के अंदर होने वाली त्रुटियाँ भी पकड़ी जाती हैं।
- एक try दूसरे try के अंदर रखा जा सकता है। अंदर वाले के catch हिस्से में हुई त्रुटि बाहर वाले catch में जाती है।
- try किसी [OnError](./onerror.md) ट्रैप से पहले आता है: try के अंदर की त्रुटि उसके catch में जाती है।

catch में, [LastError](./lasterror.md), [LastErrorLine](./lasterrorline.md) और [LastErrorMessage](./lasterrormessage.md) बताते हैं कि कौन सी त्रुटि थी।

### उदाहरण

    for t = -1 to 1
       try
          print "9/"+t + "= " + (9/t)
       catch
          print "division by zero"
       end try
    next t
यह दिखाएगा:

    9/-1= -9.0
    division by zero
    9/1= 9.0
### यह भी देखें

[त्रुटि कोड](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### इतिहास

|         |                |
|---------|----------------|
| 1.0.0.2 | इस संस्करण में नया |
