---
title: "Gosub / Return"
sidebar_label: "Gosub / Return"
---

## Gosub / Return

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

[Goto](./goto.md), [Return](./return.md)

### टिप्पणियाँ

संस्करण 0.9.9.2 से [Goto](./goto.md), [Gosub](./gosubreturn.md) और लेबल [Function](./function.md) और [Subroutine](./subroutine.md) परिभाषाओं के अंदर इस्तेमाल नहीं हो सकते।
