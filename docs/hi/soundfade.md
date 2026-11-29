---
title: "SoundFade"
sidebar_label: "SoundFade"
---

## SoundFade (स्टेटमेंट)

### प्रारूप

**soundfade** *प्लेयर#*, *आवाज़*, *सेकंड*\
**soundfade** *प्लेयर#*, *आवाज़*, *सेकंड*, *विलंब*\
**soundfade** *संसाधन*, *आवाज़*, *सेकंड*, *विलंब*

### विवरण

किसी ध्वनि की आवाज़ को *सेकंड* में धीरे-धीरे नए लक्ष्य *आवाज़* तक बदलता है, वैकल्पिक रूप से फ़ेड शुरू होने से पहले *विलंब* सेकंड रुककर। *सेकंड* और *विलंब* दोनों सेकंड में हैं और भिन्न हो सकते हैं।

- *प्लेयर#* वह पूर्णांक id है जो [SoundPlayer](./soundplayer.md) लौटाता है।
- *संसाधन* [SoundLoad](./soundload.md) से मिला हैंडल है; फ़ेड तय कर दिया जाता है और अगली बार वह संसाधन बजने पर लागू होता है।
- *आवाज़* लक्ष्य स्तर है, 0 (शांत) से 10 (पूरी); इस सीमा के बाहर के मान सीमा में लाए जाते हैं।

अगर *सेकंड* और *विलंब* दोनों लगभग 25 ms से छोटे हैं, तो बदलाव तुरंत लागू होता है, ठीक [SoundVolume](./soundvolume.md) की तरह। तीन-आर्ग्युमेंट वाले रूप में फ़ेड बिना विलंब के शुरू होता है।

### उदाहरण

    music = soundplayer("song.mp3")
    soundvolume music, 0
    soundplay music
    soundfade music, 10, 3.0        # 3 सेकंड में पूरी आवाज़ तक बढ़ाएँ
    # ... बाद में ...
    soundfade music, 0, 2.0, 5.0    # 5s बाद, 2s में फीका करें

### यह भी देखें

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundLoop](./soundloop.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundVolume](./soundvolume.md), [Volume](./volume.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
