---
title: "SoundState"
sidebar_label: "SoundState"
---

## SoundState (फ़ंक्शन)

### प्रारूप

**soundstate** ( *प्लेयर#* )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

किसी ध्वनि इंस्टेंस की बजने की स्थिति लौटाता है। *प्लेयर#* वह पूर्णांक id है जो [SoundPlayer](./soundplayer.md) लौटाता है।

| मान | अर्थ |
|-------|-------------------------------|
| 0 | रुका हुआ (या बजना पूरा) |
| 1 | बज रहा है |
| 2 | pause किया हुआ |

### उदाहरण

    music = soundplayer("song.mp3")
    soundplay music
    while soundstate(music) = 1
        pause 0.1
    endwhile
    print "playback ended"

### यह भी देखें

[Sound](./sound.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
