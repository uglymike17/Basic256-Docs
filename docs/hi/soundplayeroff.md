---
title: "SoundPlayerOff"
sidebar_label: "SoundPlayerOff"
---

## SoundPlayerOff (स्टेटमेंट)

### प्रारूप

**soundplayeroff** *प्लेयर#*\
**soundplayeroff**

### विवरण

[SoundPlayer](./soundplayer.md) से बने प्लेयर को फिर से एक साधारण ध्वनि बना देता है: उसे रोककर छोड़ दिया जाता है, ताकि बाद में दोबारा इस्तेमाल के लिए ज़िंदा रखे जाने के बजाय वह किसी भी पूरी हुई ध्वनि की तरह अपने-आप साफ़ हो जाए। *प्लेयर#* वह पूर्णांक id है जो [SoundPlayer](./soundplayer.md) लौटाता है; बिना आर्ग्युमेंट सबसे हाल में बजाई गई ध्वनि इस्तेमाल होती है।

पूरी ध्वनि प्रणाली बंद किए बिना किसी अब बेकार प्लेयर को मुक्त करने के लिए इसे इस्तेमाल करें ([SoundSystem](./soundsystem.md) कोड 3 से तुलना करें, जो सब कुछ मुक्त करता है)।

### उदाहरण

    music = soundplayer("song.mp3")
    soundplay music
    pause 2.0
    soundplayeroff music     # इस प्लेयर को रोकें और मुक्त करें

### यह भी देखें

[Sound](./sound.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundStop](./soundstop.md), [SoundSystem](./soundsystem.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
