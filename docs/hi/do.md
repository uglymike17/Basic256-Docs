---
title: "Do"
sidebar_label: "Do"
---

## Do / Until (स्टेटमेंट)

### प्रारूप

**do**\
(टैब)[स्टेटमेंट](./programsyntax.md)\
**until** [बूलियन_व्यंजक](./booleanexpressions.md)

### विवरण

do लूप के अंदर के [स्टेटमेंट](./programsyntax.md) तब तक चलाता है जब तक [बूलियन_व्यंजक](./booleanexpressions.md) सत्य न हो जाए। Do / Until स्टेटमेंटों को एक या अधिक बार चलाता है। जाँच हर बार लूप का कोड चलने के बाद होती है।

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

### यह भी देखें

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### इतिहास

|        |                |
|--------|----------------|
| 0.9.4g | इस संस्करण में नया |
