---
title: "If / Then"
sidebar_label: "If / Then"
---

## If / Then (स्टेटमेंट)

### प्रारूप

**if** [बूलियन_व्यंजक](./booleanexpressions.md) **then** [स्टेटमेंट](./programsyntax.md)\
**if** [बूलियन_व्यंजक](./booleanexpressions.md) **then** [स्टेटमेंट](./programsyntax.md) **else** [स्टेटमेंट](./programsyntax.md)\
**if** [बूलियन_व्यंजक](./booleanexpressions.md) **then** [संयुक्त_स्टेटमेंट](./compoundstatementprogramsyntax.md)\
**if** [बूलियन_व्यंजक](./booleanexpressions.md) **then** [संयुक्त_स्टेटमेंट](./compoundstatementprogramsyntax.md) **else** [संयुक्त_स्टेटमेंट](./compoundstatementprogramsyntax.md)\

------------------------------------------------------------------------

**if** [बूलियन_व्यंजक](./booleanexpressions.md) **then**\
[स्टेटमेंट](./programsyntax.md)\
**end if**

------------------------------------------------------------------------

**if** [बूलियन_व्यंजक](./booleanexpressions.md) **then**\
[स्टेटमेंट](./programsyntax.md)\
**else**\
[स्टेटमेंट](./programsyntax.md)\
**end if**

### विवरण

एक पंक्ति वाला IF *बूलियन_व्यंजक* की गणना करता है; सत्य होने पर then के बाद के [स्टेटमेंट](./programsyntax.md) चलते हैं, वरना अगली पंक्ति से आगे चलता है। कई पंक्तियों वाले if स्टेटमेंट के भी दो रूप हैं: एक केवल सत्य वाले ब्लॉक के साथ, और एक सत्य और असत्य दोनों ब्लॉकों के साथ।

### उदाहरण

    print "Guess my letter - press a key"
    # उपयोगकर्ता के कुंजी दबाने का इंतज़ार करें
    do
      a = key
      pause .01
    until a <> 0
    #
    if chr(a) = "Z" then
       print "Yippie, you pressed the Z key!!!"
    else
       print "darn, you pressed something else."
    end if
    #
    end

### यह भी देखें

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### इतिहास

|         |                                          |
|---------|------------------------------------------|
| 0.9.4g  | कई पंक्तियों वाला If/Then/Else/EndIf     |
| 1.1.0.0 | एक पंक्ति वाला If/Then/Else जोड़ा गया    |
