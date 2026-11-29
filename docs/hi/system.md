---
title: "System"
sidebar_label: "System"
---

## System (स्टेटमेंट)

### प्रारूप

**system** [व्यंजक](./expressions.md)\
**system** ( [व्यंजक](./expressions.md) )

### विवरण

कोई कमांड या दूसरा प्रोग्राम चलाता है और उसके ख़त्म होने तक इंतज़ार करता है। चेतावनी: यह बहुत ख़तरनाक स्टेटमेंट हो सकता है। इसे तभी इस्तेमाल करें जब आप जानते हों कि क्या कर रहे हैं।

स्ट्रिंग में पहले नामित प्रोग्राम सीधे शुरू होता है, बाकी स्ट्रिंग उसके आर्ग्युमेंट होती है। कोई टर्मिनल विंडो नहीं खुलती और कोई कमांड शेल इस्तेमाल नहीं होता, और कमांड जो कुछ छापती है वह फेंक दिया जाता है। जो कमांड अपना अलग प्रोग्राम न होकर किसी शेल का हिस्सा हैं -- Windows पर **dir**, **copy** और **del** -- उनके लिए शेल का नाम देना पड़ता है: system "cmd /c dir > files.txt" फ़ाइलों की सूची files.txt में लिखता है, जबकि system "dir" चुपचाप कुछ नहीं करता।

यह स्टेटमेंट तब तक बंद रहता है जब तक वरीयताएँ/उन्नत/"SYSTEM स्टेटमेंट की अनुमति" इसकी अनुमति न दे। **अनुमति न दें**, जो डिफ़ॉल्ट है, के साथ यह प्रोग्राम को "You do not have permission to use this statement/function." त्रुटि के साथ रोक देता है। **उपयोगकर्ता से पुष्टि पूछें** के साथ BASIC256 कमांड दिखाकर पहले पूछता है; --silent से चलाए गए प्रोग्राम से पूछा नहीं जा सकता और उसे मना कर दिया जाता है। **अनुमति दें** हर कमांड को बिना पूछे चलाता है।

### उदाहरण

    system "notepad"
    print "Notepad has been closed."

Windows पर Notepad खोलता है और Notepad फिर से बंद होने पर संदेश छापता है।

### यह भी देखें

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### इतिहास

|        |                |
|--------|----------------|
| 0.9.5h | इस संस्करण में नया |
