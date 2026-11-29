---
title: "Function"
sidebar_label: "Function"
---

## Function (स्टेटमेंट)

### प्रारूप

**function** फ़ंक्शन_नाम ( [फ़ंक्शन_चर_सूची](./functionvariablelist.md) )\
(टैब)[स्टेटमेंट](./programsyntax.md)\
**end function**

### विवरण

एक फ़ंक्शन बनाता है जो शून्य या अधिक मान लेता है, उन्हें प्रोसेस करता है और एक मान लौटाता है। फ़ंक्शन स्ट्रिंग, पूर्णांक और दशमलव संख्याएँ लौटा सकता है; मान के साथ [Return](./return.md) स्टेटमेंट चलाकर, या फ़ंक्शन के नाम को मान देकर और *End Function* स्टेटमेंट तक पहुँचकर। फ़ंक्शन के अंदर इस्तेमाल हुए सभी चर उस फ़ंक्शन के स्थानीय होते हैं और बुलाने वाले कोड के मान नहीं बदलते।

फ़ंक्शन के चर शून्य या अधिक, कॉमा से अलग, चरों की सूची होते हैं। ऐरे और चर [Ref](./ref.md) परिभाषा से संदर्भ (reference) द्वारा दिए जा सकते हैं।

फ़ंक्शन प्रोग्राम में कहीं भी परिभाषित हो सकते हैं, पर किसी दूसरे फ़ंक्शन, [Subroutine](./subroutine.md) या नियंत्रण ब्लॉक ([If/Then](./if.md), [Do/Until](./do.md), …) के अंदर नहीं।

### उदाहरण

    print double("Hello")
    print double(9)
    print triple(3)
    end

    function double(a)
       double = a + a
    end function

    function triple(b)
       return b * 3
    end function

यह दिखाएगा:\

    HelloHello
    18
    9

### यह भी देखें

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### इतिहास

|          |                                      |
|----------|--------------------------------------|
| 0.9.9.1  | इस संस्करण में नया                   |
| 1.99.99. | चर/फ़ंक्शन का प्रकार हटाया गया       |
