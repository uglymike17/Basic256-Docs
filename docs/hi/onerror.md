---
title: "OnError"
sidebar_label: "OnError"
---

## OnError (स्टेटमेंट)

### प्रारूप

**onerror** [लेबल](./labelprogramsyntax.md)\
**onerror** *सबरूटीन_नाम* **( )**

### विवरण

एक त्रुटि ट्रैप स्थापित करता है। इसके बाद, जब कोई रनटाइम त्रुटि या चेतावनी होती है, BASIC-256 प्रोग्राम रोकने के बजाय ट्रैप चलाता है।

- **onerror** *लेबल* [लेबल](./labelprogramsyntax.md) वाला कोड [Gosub](./gosubreturn.md) की तरह चलाता है। उस कोड का अंत [Return](./gosubreturn.md) से होना चाहिए।
- **onerror** *सबरूटीन_नाम*() [Subroutine](./subroutine.md) को बुलाता है। कोष्ठक ज़रूरी हैं: उनके बिना नाम लेबल माना जाता है। सबरूटीन में पैरामीटर नहीं हो सकते।

ट्रैप पूरा होने पर प्रोग्राम उसी स्टेटमेंट में आगे चलता है जिसमें त्रुटि हुई थी। विफल संक्रिया एक ख़ाली मान देती है: गणना में 0, स्ट्रिंग में खाली स्ट्रिंग। ट्रैप के अंदर [LastError](./lasterror.md), [LastErrorLine](./lasterrorline.md), [LastErrorMessage](./lasterrormessage.md) और [LastErrorExtra](./lasterrorextra.md) बताते हैं कि क्या गड़बड़ हुई।

त्रुटि ट्रैप एक स्टैक में रखे जाते हैं, इसलिए [OffError](./offerror.md) से न हटाया गया आख़िरी परिभाषित ट्रैप सक्रिय होता है। [Try / Catch / End Try](./try.md) के अंदर की त्रुटि उसके catch में जाती है, ट्रैप में नहीं।

अगर ट्रैप ख़ुद त्रुटि करे, तो उस त्रुटि के लिए ट्रैप फिर बुलाया जाता है, और फिर: प्रोग्राम अपने-आप नहीं रुकता। ट्रैप को सरल रखें।

### उदाहरण

    # लेबल से त्रुटियाँ पकड़ें
    onerror nicetrap
    print 1
    print 10 / 0
    open 99, "bogus.file"
    print "Runs Anyway"

    # पकड़ बंद करें, और अगली त्रुटि पर रुकें (डिफ़ॉल्ट)
    offerror
    print 2
    print 10 / 0
    print "never get here"
    end

    nicetrap:
    print "trap - line " + lasterrorline + " - error " + lasterror + " - " + lasterrormessage
    return

यह दिखाएगा:

    1
    trap - line 4 - error 50 - Division by zero
    0.0
    trap - line 5 - error 5 - Invalid File Number
    Runs Anyway
    2
    ERROR on line 11: Division by zero.

वही सबरूटीन के साथ:

    # सबरूटीन से त्रुटियाँ पकड़ें
    onerror trap()
    print "z = " + z
    x = 10 / 0
    print "x = " + x
    end

    subroutine trap()
       print "error " + lasterror + " on line " + lasterrorline + ": " + lasterrormessage
    end subroutine

यह दिखाएगा:

    error 13 on line 3: Variable z has not been assigned a value
    z =
    error 50 on line 4: Division by zero
    x = 0.0

उपयोग का एक और उदाहरण [ThrowError](./throwerror.md) पृष्ठ पर देखें।

### यह भी देखें

[त्रुटि कोड](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### इतिहास

|        |                |
|--------|----------------|
| 0.9.6z | इस संस्करण में नया |
