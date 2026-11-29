---
title: "मैप"
sidebar_label: "मैप"
---

## मैप

मैप, जिन्हें Python में डिक्शनरी भी कहते हैं, [Map](./map.md) स्टेटमेंट से बनाए जाते हैं। उनमें संख्याएँ या स्ट्रिंग रखी जा सकती हैं। मैप के किसी ख़ास तत्व तक पहुँचने के लिए वर्ग कोष्ठकों में उस तत्व से जुड़ी स्ट्रिंग कुंजी लिखी जाती है।

आप [ऐरे की लंबाई](./arraylength.md) वाला \[?\] ऑपरेटर या [Length](./length.md) फ़ंक्शन इस्तेमाल कर सकते हैं।

अंदरूनी रूप से मैप वर्णानुक्रम में रखे जाते हैं। [For Next](./fornext.md) स्टेटमेंट से मैप पर आसानी से लूप चलाया जा सकता है।

    map grades

    grades['bob'] = 90
    grades['mary'] = 96
    grades['jimmy'] = 76

    total = 0
    foreach name in grades
        ? name, grades[name]
        total = total + grades[name]
    next name

    ? "the class average is", total/length(grades)

यह दिखाएगा:

    bob           90
    jimmy         76
    mary          96
    the class average is        87.3333333333

### इतिहास

|         |                |
|---------|----------------|
| 2.0.0.0 | इस संस्करण में नया |
