---
title: "Maximize"
sidebar_label: "Maximize"
---

## Maximize (स्टेटमेंट)

### प्रारूप

**maximize** ( [बूलियन_व्यंजक](./booleanexpressions.md) )\
**maximize** [बूलियन_व्यंजक](./booleanexpressions.md)

### विवरण

प्रोग्राम के अंदर से BASIC-256 की मुख्य विंडो को — जिसमें संपादन, टेक्स्ट आउटपुट और ग्राफ़िक्स आउटपुट विंडो होती हैं — अधिकतम (maximize) या पुनर्स्थापित (restore) करता है।

**maximize 1** ठीक वही करता है जो विंडो का अपना maximize बटन करता है, और **maximize 0** वही जो restore बटन करता है, यानी विंडो को अधिकतम होने से पहले के आकार और स्थिति पर लौटा देता है।

अंदर की विंडो अतिरिक्त जगह उसी तरह बाँटती हैं जैसे हाथ से maximize करने पर: संपादन विंडो अधिक से अधिक दो-तिहाई चौड़ाई रखती है और ग्राफ़िक्स तथा टेक्स्ट आउटपुट विंडो बाकी बाँट लेती हैं।

चूँकि यह विंडो की सामान्य स्थिति है, कोई अलग सेटिंग नहीं, इसलिए BASIC-256 बंद होने पर यह विंडो की बाकी ज्यामिति के साथ याद रखी जाती है, ठीक वैसे जैसे आप ख़ुद ये बटन दबाते हैं। इसलिए जो प्रोग्राम विंडो को अधिकतम करता है, वह अगली बार BASIC-256 शुरू होने पर भी उसे अधिकतम छोड़ देता है। अगर आप यह नहीं चाहते तो प्रोग्राम के अंत में **maximize 0** जोड़ें।

[EditVisible](./editvisible.md), [GraphVisible](./graphvisible.md) और [OutputVisible](./outputvisible.md) के विपरीत, जो मुख्य विंडो के अंदर के पैन दिखाते और छिपाते हैं, **maximize** मुख्य विंडो को ही बदलता है। दोनों को मिलाया जा सकता है — जिन पैन की ज़रूरत नहीं उन्हें छिपाएँ, फिर बाकी को अधिकतम करें।

दो स्थितियाँ जहाँ यह स्टेटमेंट कुछ नहीं करता:

- **-f** (**--full**) [कमांड लाइन विकल्प](./commandline.md) से शुरू हुआ प्रोग्राम कभी अधिकतम हुए बिना उपलब्ध स्क्रीन भरने तक बड़ा किया जाता है, इसलिए वहाँ **maximize 0** को पुनर्स्थापित करने को कुछ नहीं मिलता। **maximize 1** फिर भी काम करता है।
- **-s** (**--silent**) से शुरू हुए प्रोग्राम की स्क्रीन पर कोई विंडो ही नहीं होती, इसलिए किसी भी मान पर कुछ नहीं होता।

### उदाहरण

    print "filling the screen"
    editvisible 0
    maximize 1
    pause 2

    print "and back the way it was found"
    maximize 0
    editvisible 1

### यह भी देखें

[कमांड लाइन विकल्प](./commandline.md), [EditVisible](./editvisible.md), [Graphsize](./graphsize.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md), [MainToolbarVisible](./maintoolbarvisible.md), [Ostype](./ostype.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [System](./system.md), [Version](./version.md)

### इस संस्करण में नया

2.1.0.0
