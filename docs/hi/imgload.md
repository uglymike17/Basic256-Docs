---
title: "Imgload"
sidebar_label: "Imgload"
---

## Imgload (स्टेटमेंट)

### प्रारूप

**imgload** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [फ़ाइल_नाम](./stringexpressions.md)\
**imgload** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [फ़ाइल_नाम](./stringexpressions.md) )\
**imgload** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [फ़ाइल_नाम](./stringexpressions.md)\
**imgload** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [फ़ाइल_नाम](./stringexpressions.md) )\
**imgload** [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [घुमाव_व्यंजक](./floatexpressions.md), [फ़ाइल_नाम](./stringexpressions.md)\
**imgload** ( [x_स्थिति](./numericexpressions.md), [y_स्थिति](./numericexpressions.md), [पैमाना_व्यंजक](./floatexpressions.md), [घुमाव_व्यंजक](./floatexpressions.md), [फ़ाइल_नाम](./stringexpressions.md) )\

### विवरण

किसी फ़ाइल से इमेज या तस्वीर लोड करके उसे ग्राफ़िक्स आउटपुट विंडो पर पेंट करता है।\
पैरामीटर [x_स्थिति](./numericexpressions.md) और [y_स्थिति](./numericexpressions.md) स्क्रीन पर लोड की गई इमेज के केंद्र (CENTER) की जगह दर्शाते हैं। यह व्यवहार बाकी सभी ग्राफ़िक्स स्टेटमेंटों से अलग है। घुमाव की धुरी भी यही केंद्र होती है।\
Imgload स्टेटमेंट ज़्यादातर आम इमेज फ़ाइल प्रारूप पढ़ता है, जिनमें BMP (Windows Bitmap), GIF (Graphic Interchange Format), JPG/JPEG (Joint Photographic Experts Group) और PNG (Portable Network Graphics) शामिल हैं।\
वैकल्पिक रूप से लोड की गई इमेज का आकार दिए गए पैमाने से बदलता है (1=सामान्य आकार), और इमेज को उसके केंद्र के चारों ओर दिए गए कोण से घुमाता भी है (घड़ी की दिशा में, रेडियन में)।

निर्देशांक पूर्ण संख्याएँ या भिन्न हो सकते हैं। जब तक कोई [Window](./window.md) सेट न हो, वे पिक्सेल में मापे जाते हैं; Window सेट होने पर वे उसी की इकाइयों में होते हैं।

तस्वीर ख़ुद हमेशा पिक्सेल में मापी जाती है। Window उसका केंद्र तय करता है पर उसे बड़ा या छोटा नहीं करता, ठीक वैसे ही जैसे वह [PenWidth](./penwidth.md) और [Font](./font.md) को नहीं छूता। इमेज को अलग आकार में पेंट करने के लिए ऊपर का पैमाना आर्ग्युमेंट इस्तेमाल करें।

### यह भी देखें

[Font](./font.md), [Imgload](./imgload.md), [Imgsave](./imgsave.md), [PenWidth](./penwidth.md), [Window](./window.md)

### इतिहास

|        |                                                           |
|--------|-----------------------------------------------------------|
| 0.9.6l | इस संस्करण में नया                                        |
| 2.3    | केंद्र [Window](./window.md) की इकाइयों में दिया जा सकता है |
