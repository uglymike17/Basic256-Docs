---
title: "While"
sidebar_label: "While"
---

## While / End While (स्टेटमेंट)

### प्रारूप

**while** [बूलियन_व्यंजक](./booleanexpressions.md)\
(टैब)[स्टेटमेंट](./programsyntax.md)\
**end while**

### विवरण

while लूप के अंदर के [स्टेटमेंट](./programsyntax.md) तब तक चलाता है जब तक [बूलियन_व्यंजक](./booleanexpressions.md) असत्य न हो जाए। While / End While स्टेटमेंटों को शून्य या अधिक बार चलाता है। जाँच लूप का कोड चलने से पहले होती है।

### उदाहरण

    r = 1
    while r < 6
      print r
      r = r + 1
    end while

यह दिखाएगा:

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
