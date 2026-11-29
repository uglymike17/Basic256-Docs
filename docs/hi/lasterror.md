---
title: "LastError"
sidebar_label: "LastError"
---

## LastError (फ़ंक्शन)

### प्रारूप

**lasterror**\
**lasterror** ( )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

[Try / Catch / EndTry](./try.md) या [OnError](./onerror.md) से पकड़ी गई आख़िरी रनटाइम त्रुटि या चेतावनी का नंबर लौटाता है। यह मान अगली त्रुटि तक बना रहता है, catch या ट्रैप ख़त्म होने के बाद भी। किसी त्रुटि से पहले यह 0 लौटाता है।

चेतावनियों के नंबर 65536 और उससे ऊपर होते हैं। नंबर [त्रुटि कोड](./errorcodes.md) पृष्ठ पर दिए गए हैं, और ज़्यादातर का एक स्थिरांक है, इसलिए प्रोग्राम उदाहरण के लिए `lasterror = error_divzero` जाँच सकता है।

### उदाहरण

    print lasterror
    try
       print 1 / 0
    catch
       print "caught"
    end try
    print lasterror + " on line " + lasterrorline + ": " + lasterrormessage

यह दिखाएगा:

    0
    caught
    50 on line 3: Division by zero

उपयोग के और उदाहरण [OnError](./onerror.md) और [ThrowError](./throwerror.md) पृष्ठों पर देखें।

### यह भी देखें

[त्रुटि कोड](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### इतिहास

|        |                |
|--------|----------------|
| 0.9.6z | इस संस्करण में नया |
