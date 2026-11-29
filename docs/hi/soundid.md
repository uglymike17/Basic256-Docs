---
title: "SoundID"
sidebar_label: "SoundID"
---

## SoundID (फ़ंक्शन)

### प्रारूप

**soundid**

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

सबसे हाल में बजाई गई ध्वनि का id लौटाता है। यह वही id है जो [SoundPlayer](./soundplayer.md) लौटाता है, पर इससे सरल [SoundPlay](./soundplay.md) स्टेटमेंट से शुरू हुई ध्वनि का id भी पकड़ा जा सकता है, ताकि बाद में उसे [SoundStop](./soundstop.md), [SoundLength](./soundlength.md) और *प्लेयर#* लेने वाले दूसरे फ़ंक्शनों से संबोधित किया जा सके।

### उदाहरण

    soundplay "song.mp3"
    music = soundid          # अभी शुरू हुई चीज़ का id पकड़ें
    pause 2.0
    print soundposition(music)
    soundstop music

### यह भी देखें

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
