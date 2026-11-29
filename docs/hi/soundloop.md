---
title: "SoundLoop"
sidebar_label: "SoundLoop"
---

## SoundLoop (स्टेटमेंट)

### प्रारूप

**soundloop** *प्लेयर#*, *गिनती*\
**soundloop** *संसाधन*, *गिनती*\
**soundloop** *गिनती*

### विवरण

तय करता है कि ध्वनि कितनी बार दोहराई जाएगी।

- **soundloop** *प्लेयर#*, *गिनती* — किसी ध्वनि इंस्टेंस की दोहराव गिनती सेट करता है, जहाँ *प्लेयर#* वह पूर्णांक id है जो [SoundPlayer](./soundplayer.md) लौटाता है।
- **soundloop** *संसाधन*, *गिनती* — [SoundLoad](./soundload.md) से लोड किए संसाधन की डिफ़ॉल्ट दोहराव गिनती सेट करता है; उस संसाधन का हर भावी बजना यही गिनती इस्तेमाल करता है।
- **soundloop** *गिनती* — सबसे हाल में बजाई गई ध्वनि पर लागू होता है।

*गिनती* 1 ध्वनि को एक बार बजाती है (डिफ़ॉल्ट)। गिनती 2 दो बार बजाती है, आदि। गिनती **0 ध्वनि को अनिश्चित काल तक दोहराती है**, जब तक उसे [SoundStop](./soundstop.md) से रोका न जाए।

बजाना शुरू करने से पहले (या किसी संसाधन पर उसे बजाने से पहले) लूप गिनती सेट करें।

### उदाहरण

    beat = soundplayer("drum.wav")
    soundloop beat, 0        # हमेशा के लिए लूप
    soundplay beat
    pause 10.0
    soundstop beat

### यह भी देखें

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundStop](./soundstop.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
