---
title: "Gosub"
sidebar_label: "Gosub"
---

## Gosub (स्टेटमेंट)

### प्रारूप

**gosub** [लेबल](./labelprogramsyntax.md)\
\
लेबल:\
[स्टेटमेंट](./programsyntax.md)\
**return**

### विवरण

दिए गए लेबल पर कूदता है। [Return](./return.md) स्टेटमेंट मिलने पर प्रोग्राम Gosub के बाद वाली पंक्ति से आगे चलता है। Gosub दूसरे gosub को बुला सकते हैं, पर सारे चर साझा होते हैं।

### उदाहरण

    a$ = "Hello"
    gosub double
    print a$
    b = 3
    gosub triple
    print b
    end

    double:
    a$ = a$ + a$
    return

    triple:
    b = b * 3
    return

यह दिखाएगा:\

    HelloHello
    9

### यह भी देखें

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### टिप्पणियाँ

संस्करण 0.9.9.2 से [Goto](./goto.md), [Gosub](./gosub.md) और लेबल [Function](./function.md) और [Subroutine](./subroutine.md) परिभाषाओं के अंदर इस्तेमाल नहीं हो सकते।
