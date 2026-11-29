---
title: "Subroutine"
sidebar_label: "Subroutine"
---

## Subroutine (स्टेटमेंट)

### प्रारूप

**subroutine** सबरूटीन_नाम ( [फ़ंक्शन_चर_सूची](./functionvariablelist.md) )\
(टैब)[स्टेटमेंट](./programsyntax.md)\
**end subroutine**

### विवरण

एक सबरूटीन (या उप-प्रोग्राम) बनाता है जो शून्य या अधिक मान लेकर उन्हें प्रोसेस करता है। सबरूटीन उपयोगकर्ता को कोई मान वापस नहीं लौटाता, बस वह करता है जो आप चाहते हैं। सबरूटीन का चलना ख़त्म होकर नियंत्रण “[call](./call.md)” करने वाले प्रोग्राम पर तब लौटता है जब [Return](./return.md) स्टेटमेंट चलता है या *End Subroutine* स्टेटमेंट तक पहुँचा जाता है। सबरूटीन के अंदर इस्तेमाल हुए सभी चर, जो पहले [Global](./global.md) घोषित नहीं हुए, सबरूटीन के स्थानीय होते हैं और बुलाने वाले कोड के मान नहीं बदलते।

सबरूटीन के चर शून्य या अधिक, कॉमा से अलग, चरों की सूची होते हैं। ऐरे और चर [Ref](./ref.md) परिभाषा से संदर्भ द्वारा दिए जा सकते हैं।

सबरूटीन प्रोग्राम में कहीं भी परिभाषित हो सकते हैं, पर किसी दूसरे [Function](./function.md), [Subroutine](./subroutine.md) या नियंत्रण ब्लॉक ([If/Then](./if.md), [Do/Until](./dountil.md), …) के अंदर नहीं।

### उदाहरण

    # 100 यादृच्छिक वृत्त
    clg
    for x = 1 to 100
       call draw()
    next x
    end

    function rnd(n)
       rnd = int(rand*n)
    end function

    subroutine draw()
       color rgb(rnd(256),rnd(256),rnd(256))
       circle rnd(graphwidth), rnd(graphheight), rnd(graphwidth/10)
    end subroutine

यह बनाता है:\
![वृत्त](@site/static/img/wiki/en/subroutine_circle.png)

### यह भी देखें

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### इतिहास

|         |                |
|---------|----------------|
| 0.9.9.1 | इस संस्करण में नया |
