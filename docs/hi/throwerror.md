---
title: "ThrowError"
sidebar_label: "ThrowError"
---

## ThrowError (स्टेटमेंट)

### प्रारूप

**throwerror** *पूर्णांक_व्यंजक*\
**throwerror** ( *पूर्णांक_व्यंजक* )

### विवरण

दिए गए नंबर के साथ एक रनटाइम त्रुटि पैदा करता है। इसे किसी भी दूसरी त्रुटि की तरह संभाला जाता है: इसे [Try / Catch / EndTry](./try.md) या [OnError](./onerror.md) ट्रैप से पकड़ा जा सकता है, और इनके बिना प्रोग्राम रुक जाता है। किसी [Subroutine](./subroutine.md) या [Function](./function.md) के अंदर से फेंके जाने पर यह उससे सीधे बाहर catch तक कूद जाता है।

ऐसा नंबर इस्तेमाल करें जिसे BASIC-256 ख़ुद इस्तेमाल नहीं करता (देखें [त्रुटि कोड](./errorcodes.md)), जैसे 1000 या अधिक: तब [LastErrorMessage](./lasterrormessage.md) "User thrown error number" लौटाता है। BASIC-256 द्वारा पहले से इस्तेमाल होने वाले नंबर को उस त्रुटि का संदेश मिलता है।

### उदाहरण

    for speed = 50 to 150 step 50
       try
          call setspeed(speed)
       catch
          print "error " + lasterror + ": " + lasterrormessage
       end try
    next speed
    end

    subroutine setspeed(s)
       if s > 100 then throwerror 1001
       print "speed set to " + s
    end subroutine

यह दिखाएगा:

    speed set to 50
    speed set to 100
    error 1001: User thrown error number

[OnError](./onerror.md) ट्रैप के साथ:

    onerror errortrap
    print "before error"
    throwerror 99
    print "after error"
    end

    errortrap:
    print "error " + lasterror + " happened"
    return

यह दिखाएगा:

    before error
    error 99 happened
    after error

### यह भी देखें

[त्रुटि कोड](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.6.75 | इस संस्करण में नया |
