---
title: "SoundVolume"
sidebar_label: "SoundVolume"
---

## SoundVolume (स्टेटमेंट)

### प्रारूप

**soundvolume** *प्लेयर#*, *आवाज़*\
**soundvolume** *संसाधन*, *आवाज़*

### विवरण

दूसरी ध्वनियों या मुख्य [Volume](./volume.md) पर असर डाले बिना किसी एक ध्वनि की आवाज़ सेट करता है। *आवाज़* 0 (शांत) से 10 (पूरी आवाज़) तक है; इस सीमा के बाहर के मान सीमा में लाए जाते हैं।

- **soundvolume** *प्लेयर#*, *आवाज़* — किसी ख़ास ध्वनि इंस्टेंस की आवाज़ सेट करता है, जहाँ *प्लेयर#* वह पूर्णांक id है जो [SoundPlayer](./soundplayer.md) लौटाता है।
- **soundvolume** *संसाधन*, *आवाज़* — [SoundLoad](./soundload.md) से लोड किए संसाधन की डिफ़ॉल्ट आवाज़ सेट करता है; उस संसाधन का हर भावी बजना इसी आवाज़ से शुरू होता है। उस हैंडल वाला कोई संसाधन लोड न हो तो ERROR_SOUNDRESOURCE आती है।

### उदाहरण

    quiet$ = soundload("bounce.mp3")
    soundvolume quiet$, 3      # इस संसाधन के भावी बजने धीमे होंगे
    soundplay quiet$

    music = soundplayer("song.mp3")
    soundplay music
    soundvolume music, 8       # केवल यह इंस्टेंस

### यह भी देखें

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [Volume](./volume.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
