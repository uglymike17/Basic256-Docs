---
title: "SoundWait"
sidebar_label: "SoundWait"
---

## SoundWait (स्टेटमेंट)

### प्रारूप

**soundwait**\
**soundwait** *प्लेयर#*

### विवरण

ध्वनि का बजना पूरा होने तक प्रोग्राम को रोके रखता है, एप्लिकेशन (और ध्वनि प्रणाली का इवेंट लूप) ज़िंदा रखते हुए — ताकि आप ध्वनि अंत तक सुन सकें।

- **soundwait** बिना आर्ग्युमेंट सबसे हाल में बजाई गई ध्वनि का इंतज़ार करता है।
- **soundwait** *प्लेयर#* किसी ख़ास ध्वनि इंस्टेंस का इंतज़ार करता है, जहाँ *प्लेयर#* वह पूर्णांक id है जो [SoundPlayer](./soundplayer.md) लौटाता है।

बैकएंड से स्वतंत्र एक विकल्प `pause soundlength` है, जो पृष्ठभूमि प्लेयर के बजते रहने तक प्रोग्राम को क्लिप की लंबाई जितना रोक देता है।

### उदाहरण

    soundplay "song.mp3"
    print "waiting for the song to finish..."
    soundwait
    print "done."

### यह भी देखें

[Pause](./pause.md), [Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
