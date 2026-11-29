---
title: "SoundSeek"
sidebar_label: "SoundSeek"
---

## SoundSeek (स्टेटमेंट)

### प्रारूप

**soundseek** *प्लेयर#*, *स्थिति*

### विवरण

किसी ध्वनि इंस्टेंस की बजने की स्थिति को शुरुआत से *स्थिति* सेकंड पर ले जाता है। *प्लेयर#* वह पूर्णांक id है जो [SoundPlayer](./soundplayer.md) लौटाता है; *स्थिति* सेकंड में एक [संख्यात्मक_व्यंजक](./numericexpressions.md) है (भिन्न चलते हैं)।

कुछ मीडिया में बजना शुरू होते ही स्थिति बदली नहीं जा सकती; उस स्थिति में इंटरप्रेटर उसके बदलने योग्य होने का थोड़ी देर (दो सेकंड तक) इंतज़ार करता है।

### उदाहरण

    music = soundplayer("song.mp3")
    soundplay music
    soundseek music, 30.0    # 30 सेकंड आगे कूदें
    print soundposition(music)

### यह भी देखें

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
