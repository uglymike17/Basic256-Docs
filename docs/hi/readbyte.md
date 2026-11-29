---
title: "Readbyte"
sidebar_label: "Readbyte"
---

## ReadByte (फ़ंक्शन)

### प्रारूप

**readbyte**\
**readbyte** ( )\
**readbyte** ( [खुली_फ़ाइल_संख्या](./integerexpressions.md) )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

खुली फ़ाइल से अगला बाइट (8 बिट) 0-255 की संख्या के रूप में पढ़कर लौटाता है। फ़ाइल संख्या न दी जाए तो फ़ाइल संख्या शून्य (0) इस्तेमाल होती है।\
फ़ाइल [Openb](./open.md) स्टेटमेंट से खोली जानी चाहिए ताकि ASCII CR/LF रूपांतरण न हो।\
अगर आप [OpenSerial](./openserial.md) से खुला सीरियल पोर्ट पढ़ रहे हैं, तो कोई रूपांतरण नहीं होगा। साथ ही, प्राप्ति बफ़र में कोई डेटा न हो तो -1 लौटेगा।

### उदाहरण

    cls
    f$ = "binary.dat"

    print "new file"
    openb f$
    reset
    for t = 1 to 20
       n = r()
       print n+" ";
       writebyte n
    next t
    print
    close

    print "open and read"
    openb f$
    while not eof
       print readbyte()+" ";
    end while
    print

    print "position to 10 and read"
    seek 10
    while not eof
       print readbyte()+" ";
    end while
    print

    close

    end

    function r()
       r = int(rand*256)
    end function

यह कुछ ऐसा दिखाएगा:

    new file
    181 163 155 23 46 93 122 212 178 225 1 62 113 130 202 52 185 51 37 165
    open and read
    181 163 155 23 46 93 122 212 178 225 1 62 113 130 202 52 185 51 37 165
    position to 10 and read
    1 62 113 130 202 52 185 51 37 165

### यह भी देखें

[Changedir](./changedir.md), [Close](./close.md), [Currentdir](./currentdir.md), [Dir](./dir.md), [Eof](./eof.md), [Exists](./exists.md), [Freefile](./freefile.md), [Kill](./kill.md), [mkdir](./mkdir.md), [Open](./open.md), [Openb](./open.md), [OpenFileDialog](./opensavefiledialog.md), [OpenSerial](./openserial.md), [Read](./read.md), [Readbyte](./readbyte.md), [Readline](./readline.md), [Reset](./reset.md), [SaveFileDialog](./opensavefiledialog.md), [Seek](./seek.md), [Size](./size.md), [Write](./write.md), [Writebyte](./writebyte.md), [Writeline](./writeline.md)

### इतिहास

|         |                           |
|---------|---------------------------|
| 1.1.4.0 | सीरियल पोर्ट जोड़ा गया    |
