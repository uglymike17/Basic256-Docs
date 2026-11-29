---
title: "Tohex"
sidebar_label: "Tohex"
---

## ToHex (फ़ंक्शन)

### प्रारूप

ToHex ( [संख्यात्मक_व्यंजक](./numericexpressions.md) )

[स्ट्रिंग_व्यंजक](./stringexpressions.md) लौटाता है

### विवरण

यह फ़ंक्शन दी गई संख्या के पूर्णांक भाग को हेक्साडेसिमल (आधार 16) स्ट्रिंग में बदलता है। हेक्साडेसिमल हर अंक में 16 अलग मान दर्शाता है और इसमें 0-9 तथा a-f चिह्न इस्तेमाल होते हैं।

### उदाहरण

    For t = 1 to 10
    print ToHex(t)
    next t

यह छापेगा:

    1
    2
    3
    4
    5
    6
    7
    8
    9
    a
### यह भी देखें

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.9.45 | इस संस्करण में नया |
