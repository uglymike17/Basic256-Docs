---
title: "SoundLength"
sidebar_label: "SoundLength"
---

## SoundLength (फ़ंक्शन)

### प्रारूप

**soundlength**\
**soundlength** ( *प्लेयर#* )

[दशमलव_व्यंजक](./floatexpressions.md) लौटाता है

### विवरण

किसी ध्वनि की लंबाई (अवधि) सेकंड में लौटाता है।

- **soundlength** बिना आर्ग्युमेंट सबसे हाल में बजाई गई ध्वनि की लंबाई लौटाता है।
- **soundlength(** *प्लेयर#* **)** किसी ख़ास ध्वनि इंस्टेंस की लंबाई लौटाता है, जहाँ *प्लेयर#* वह पूर्णांक id है जो [SoundPlayer](./soundplayer.md) लौटाता है।

कुछ मीडिया के लिए बजना शुरू होते ही अवधि उपलब्ध नहीं होती; उस स्थिति में इंटरप्रेटर मीडिया के उसे बताने का थोड़ी देर (दो सेकंड तक) इंतज़ार करता है।

### उदाहरण

    soundplay "song.mp3"
    print "this song is " + soundlength + " seconds long"

### यह भी देखें

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundWait](./soundwait.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
