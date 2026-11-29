---
title: "SoundStop"
sidebar_label: "SoundStop"
---

## SoundStop (स्टेटमेंट)

### प्रारूप

**soundstop** *प्लेयर#*

### विवरण

किसी ध्वनि इंस्टेंस का बजना रोक देता है, जहाँ *प्लेयर#* वह पूर्णांक id है जो [SoundPlayer](./soundplayer.md) लौटाता है। [SoundPause](./soundpause.md) के विपरीत, बजने की स्थिति नहीं रहती — इंस्टेंस को फिर बजाने पर वह शुरुआत से चलता है।

### उदाहरण

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundstop music
    soundplay music      # शुरुआत से फिर चलता है

### यह भी देखें

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundWait](./soundwait.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
