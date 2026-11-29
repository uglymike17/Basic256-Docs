---
title: "SoundPlay"
sidebar_label: "SoundPlay"
---

## SoundPlay (स्टेटमेंट)

### प्रारूप

**soundplay** *फ़ाइल_नाम*\
**soundplay** *url*\
**soundplay** *संसाधन*\
**soundplay** *प्लेयर#*\
**soundplay** [ऐरे\[](./arrays.md)\]\
**soundplay** [{ आवृत्ति1, अवधि1, आवृत्ति2, अवधि2, ... }](./lists.md)

### विवरण

एक ध्वनि इंस्टेंस बनाता है, उसे शुरू करता है, और बजना पूरा होने का इंतज़ार किए बिना तुरंत लौट आता है। यह चार अलग तरह के आर्ग्युमेंट स्वीकार करता है:

1. [SoundLoad](./soundload.md) से मिली *संसाधन* स्ट्रिंग — मेमोरी के बाइट से बजाता है
2. एक सादा *फ़ाइल_नाम* या *url* — मीडिया सीधे डिस्क या नेटवर्क से पढ़ा जाता है
3. [SoundPlayer](./soundplayer.md) से मिला *प्लेयर#* — उस मौजूदा इंस्टेंस को शुरू करता है (या pause हो तो फिर चलाता है)
4. आवृत्ति/अवधि जोड़ों वाला ऐरे या सूची — बनाई गई ध्वनियाँ बजाता है (देखें [Sound](./sound.md))

[Sound](./sound.md) **soundplay** का रोकने वाला (blocking) जुड़वाँ है — वही आर्ग्युमेंट, पर अगली पंक्ति चलने से पहले बजना पूरा होने का इंतज़ार करता है।

**नोट:** स्ट्रिंग आर्ग्युमेंट वाला हर **soundplay** नए id वाला एक *नया* ध्वनि इंस्टेंस बनाता है। इसे लूप में चलाएँ तो इंस्टेंस जमा होते जाएँगे — 100 तक, उसके बाद ERROR_TOOMANYSOUNDS आती है। [SoundPlayer](./soundplayer.md) के *प्लेयर#* से बजाना उसी एक इंस्टेंस को दोबारा इस्तेमाल करता है।

### उदाहरण

    res$ = soundload("bounce.mp3")
    soundplay res$          # तुरंत लौटता है
    print "playing..."
    soundwait               # ख़त्म होने तक रुकें

### यह भी देखें

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
