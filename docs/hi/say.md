---
title: "Say"
sidebar_label: "Say"
---

## Say (स्टेटमेंट)

### प्रारूप

**say** *व्यंजक*\
**say** ( *व्यंजक* )

### विवरण

ऑपरेटिंग सिस्टम के टेक्स्ट-टू-स्पीच (TTS) इंजन से *व्यंजक* को बोलकर सुनाता है। Windows पर वर्तमान डिफ़ॉल्ट SAPI आवाज़ इस्तेमाल होती है; Linux पर eSpeak या Flite जैसी कोई स्पीच लाइब्रेरी इंस्टॉल होनी चाहिए। संख्यात्मक *व्यंजक* शब्दों के रूप में बोला जाता है (उदाहरण के लिए `3 + 7` "ten" बोला जाता है)। स्टेटमेंट वाक्यांश पूरा बोले जाने तक इंतज़ार करता है, फिर प्रोग्राम आगे चलता है।

### उदाहरण

    say "Hello, world."
    say 3 + 7            # "ten" बोलता है

### यह भी देखें

[Say](./say.md), [Sound](./sound.md), [Volume](./volume.md), [SoundLength](./soundlength.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundWait](./soundwait.md)

### इतिहास

|        |                |
|--------|----------------|
| 0.9.4  | इस संस्करण में नया |
