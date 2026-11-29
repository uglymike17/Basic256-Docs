---
title: "Foreach"
sidebar_label: "Foreach"
---

## For Each / Next (स्टेटमेंट)

### प्रारूप

**for each** [चर](./variables.md) **in** [ऐरे](./arrays.md)\
(टैब)[स्टेटमेंट](./programsyntax.md)\
**next** [चर](./variables.md)

**for each** [कुंजी](./variables.md) **in** [मैप](./maps.md)\
(टैब)[स्टेटमेंट](./programsyntax.md)\
**next** [चर](./variables.md)

**for each** [कुंजी](./variables.md) **-\>** [मान](./variables.md) **in** [मैप](./maps.md)\
(टैब)[स्टेटमेंट](./programsyntax.md)\
**next** [चर](./variables.md)

### विवरण

FOR EACH और NEXT कमांड किसी सूची, ऐरे या मैप के तत्वों पर लूप चलाने के लिए हैं। हर तत्व चर में लौटाया जाता है।

अगर ऐरे दो-आयामी है, तो उसे पहली पंक्ति के स्तंभों, फिर दूसरी पंक्ति के… क्रम में पार किया जाता है।

### उदाहरण

    for each i in {1,2,3,4}
        print i
    next i
    x = {'a','b','c'}
    for each i in x
        print i
    next i

यह दिखाएगा:

    1
    2
    3
    4
    a
    b
    c

### यह भी देखें

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### इतिहास

|         |                |
|---------|----------------|
| 2.0.0.0 | इस संस्करण में नया |
