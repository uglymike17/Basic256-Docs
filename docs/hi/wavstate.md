---
title: "Wavstate"
sidebar_label: "Wavstate"
---

## WAVstate (फ़ंक्शन)

**अप्रचलित।** WAV स्टेटमेंट अप्रचलित हैं। इनमें से कोई चलाने पर एक चेतावनी छपती है: `WAVPLAY suite is obsolete. Use SOUND/SOUNDPLAY/SOUNDPLAYER instead`। इसके बजाय [SoundState](./soundstate.md) इस्तेमाल करें।

### प्रारूप

**wavstate**\
**wavstate** ( )

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

[WAVplay](./wavplay.md) से लोड की गई वर्तमान ऑडियो फ़ाइल के बजने की स्थिति लौटाता है।

|       |             |
|-------|-------------|
| स्थिति | विवरण |
| 0     | रुकी हुई    |
| 1     | बज रही |
| 2     | ठहराई गई    |

### यह भी देखें

[Say](./say.md), [Sound](./sound.md), [Volume](./volume.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### इतिहास

|  |  |
|--|--|
| 1.1.1.3 | इस संस्करण में नया |
