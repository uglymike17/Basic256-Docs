---
title: "Fromhex"
sidebar_label: "Fromhex"
---

## FromHex (फ़ंक्शन)

### प्रारूप

**fromhex** ( [स्ट्रिंग_व्यंजक](./stringexpressions.md) )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

यह फ़ंक्शन हेक्साडेसिमल (आधार 16) स्ट्रिंग से दर्शाई गई पूर्णांक संख्या लौटाता है। हेक्साडेसिमल में हर अंक 16 अलग मान दर्शाता है और 0-9 तथा a-f चिह्न इस्तेमाल होते हैं।

### उदाहरण

    print fromhex("10")
    print fromhex("ff")

यह दिखाएगा:\

    16
    255

### यह भी देखें

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.9.45 | इस संस्करण में नया |
