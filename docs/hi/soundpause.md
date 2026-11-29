---
title: "SoundPause"
sidebar_label: "SoundPause"
---

## SoundPause (स्टेटमेंट)

### प्रारूप

**soundpause** *प्लेयर#*

### विवरण

किसी ध्वनि इंस्टेंस का बजना रोक (pause) देता है, जहाँ *प्लेयर#* वह पूर्णांक id है जो [SoundPlayer](./soundplayer.md) लौटाता है। बजने की स्थिति बनी रहती है; **soundplay** *प्लेयर#* से उसी जगह से फिर शुरू करें।

अलग से कोई "resume" स्टेटमेंट नहीं है — *प्लेयर#* के साथ [SoundPlay](./soundplay.md) रुके हुए प्लेयर को शुरू करता है या pause हुए को फिर चलाता है।

### उदाहरण

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundpause music     # बजना रोकें
    pause 1.0
    soundplay music      # जहाँ रुका था वहीं से फिर चलाएँ

### यह भी देखें

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
