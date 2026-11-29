---
title: "Dountil"
sidebar_label: "Dountil"
---

## Do / Until

### प्रारूप

**do**\
[स्टेटमेंट](./programsyntax.md)\
**until** *बूलियन_व्यंजक*

### विवरण

do लूप के अंदर के [स्टेटमेंट](./programsyntax.md) तब तक चलाता है जब तक *बूलियन_व्यंजक* असत्य रहे। Do / Until स्टेटमेंटों को एक या अधिक बार चलाता है। जाँच हर बार लूप का कोड चलने के बाद होती है।

### यह भी देखें

[For / Next](./fornext.md), [While / End While](./while.md)

### उदाहरण

    t = 1
    do
      print t
      t = t + 1
    until t > 5

यह छापेगा:

    1
    2
    3
    4
    5

### इस संस्करण में नया

0.9.4g
