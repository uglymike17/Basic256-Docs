---
title: "For"
sidebar_label: "For"
---

## For / Next (स्टेटमेंट)

### प्रारूप

**for** [चर](./variables.md) = [आरंभ_व्यंजक](./numericexpressions.md) **to** [अंत_व्यंजक](./numericexpressions.md) \[ **step** [चरण_व्यंजक](./numericexpressions.md) \]\
(टैब)[स्टेटमेंट](./programsyntax.md)\
**next** [चर](./variables.md)

### विवरण

FOR और NEXT कमांड मिलकर किसी कमांड या कमांडों के समूह को तय संख्या में चलाते हैं। FOR कमांड पहली बार मिलने पर चर को [आरंभ_व्यंजक](./numericexpressions.md) पर सेट किया जाता है।\
हर NEXT कमांड के बाद चर 1 (डिफ़ॉल्ट) से बढ़ता है, या वैकल्पिक STEP होने पर [चरण_व्यंजक](./numericexpressions.md) से, जब तक धनात्मक चरण के लिए चर [अंत_व्यंजक](./numericexpressions.md) से बड़ा, या ऋणात्मक चरण के लिए [अंत_व्यंजक](./numericexpressions.md) से छोटा न हो जाए।

### उदाहरण

    for i = 1 to 5
        print i
    next i

    print "after the for " + i

    for k = 5 to 1 step -1
        ? k
    next

यह दिखाएगा:

    1
    2
    3
    4
    5
    after the for 6
    5
    4
    3
    2
    1

### यह भी देखें

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### इतिहास

|         |                                          |
|---------|------------------------------------------|
| 2.0.0.0 | Next स्टेटमेंट में चर अब वैकल्पिक है     |
