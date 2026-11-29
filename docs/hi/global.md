---
title: "Global"
sidebar_label: "Global"
---

## Global (स्टेटमेंट)

### प्रारूप

**global** [ग्लोबल_चर_सूची](./variables.md)\

### विवरण

Global एक या अधिक (कॉमा से अलग) चरों की सूची परिभाषित करता है, जिन्हें [Subroutine](./subroutine.md) और [Function](./function.md) के अंदर पढ़ा और बदला जा सकता है। ये साधारण चर या ऐरे चर हो सकते हैं।

ग्लोबल चर केवल किसी ब्लॉक स्टेटमेंट के बाहर परिभाषित हो सकते हैं, और किसी [Function](./function.md) या [Subroutine](./subroutine.md) को बुलाने से पहले परिभाषित होने चाहिए।

### उदाहरण

    global a, name$
    dim a(10)
    dim name$(10)
    a = {1,4,6,8,45,34,76,98,43,12}
    name$ = {"Bob","Sue","Sam","Jim","Luis","Guido","Steve","Angela","Joe","Paul"}
    t = 99
    call printnames()
    print t + " was unchanged - not global"
    end

    subroutine printnames()
      for t = 0 to name$[?] -1
        print a[t] + " " + name$[t]
      next t
    end subroutine

यह दिखाएगा:\

    1 Bob
    4 Sue
    6 Sam
    8 Jim
    45 Luis
    34 Guido
    76 Steve
    98 Angela
    43 Joe
    12 Paul
    99 was unchanged - not global

### यह भी देखें

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### इस संस्करण में नया

0.9.9.1
