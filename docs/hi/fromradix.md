---
title: "Fromradix"
sidebar_label: "Fromradix"
---

## FromRadix (फ़ंक्शन)

### प्रारूप

**fromradix** ( [स्ट्रिंग_व्यंजक](./stringexpressions.md), [संख्या_आधार](./integerexpressions.md) )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

2 से 36 तक के किसी भी आधार में लिखी स्ट्रिंग को पूर्णांक मान में बदलता है।

### उदाहरण

    print fromradix("ffef",16)
    print fromradix("1001101", 2)
    print fromradix("a1z9",36)

यह दिखाएगा:\

    65519
    77
    469125

### यह भी देखें

[FromBinary](./frombinary.md), [FromHex](./fromhex.md), [FromOctal](./fromoctal.md), [FromRadix](./fromradix.md),[ToBinary](./tobinary.md), [ToHex](./tohex.md), [ToOctal](./tooctal.md), [ToRadix](./toradix.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.9.45 | इस संस्करण में नया |
