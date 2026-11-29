---
title: "SoundPlayer"
sidebar_label: "SoundPlayer"
---

## SoundPlayer (फ़ंक्शन)

### प्रारूप

**soundplayer** ( *फ़ाइल_नाम* )\
**soundplayer** ( *url* )\
**soundplayer** ( *संसाधन* )\
**soundplayer** ( [ऐरे\[](./arrays.md)\] )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

**बिना शुरू किए** एक ध्वनि इंस्टेंस बनाता है और उसका *प्लेयर#* लौटाता है। जब भी आप बाद में किसी ख़ास ध्वनि को संबोधित करना चाहें, आपको यही id चाहिए — [SoundPlay](./soundplay.md), [SoundLength](./soundlength.md), [SoundSeek](./soundseek.md), [SoundPause](./soundpause.md) आदि सभी यह पूर्णांक id लेते हैं।

स्ट्रिंग आर्ग्युमेंट वाले [SoundPlay](./soundplay.md) के विपरीत (जो हर कॉल पर एक नया इंस्टेंस बनाता है), प्लेयर एक अकेला दोबारा इस्तेमाल होने वाला इंस्टेंस है: उसे शुरू करना, रोकना और बंद करना हमेशा उसी ध्वनि को संबोधित करता है।

### उदाहरण

    music = soundplayer("song.mp3")
    soundplay music         # शुरू करें
    pause 2.0
    soundpause music        # रोकें
    pause 1.0
    soundplay music         # जहाँ रुका था वहीं से फिर चलाएँ
    soundwait music         # अंत का इंतज़ार करें

### यह भी देखें

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
