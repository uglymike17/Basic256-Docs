---
title: "SoundPosition"
sidebar_label: "SoundPosition"
---

## SoundPosition (फ़ंक्शन)

### प्रारूप

**soundposition** ( *प्लेयर#* )

[दशमलव_व्यंजक](./floatexpressions.md) लौटाता है

### विवरण

किसी ध्वनि इंस्टेंस की वर्तमान बजने की स्थिति सेकंड में लौटाता है। *प्लेयर#* वह पूर्णांक id है जो [SoundPlayer](./soundplayer.md) लौटाता है।

### उदाहरण

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    print "we are " + soundposition(music) + " seconds in"

### यह भी देखें

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
