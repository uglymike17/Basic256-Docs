---
title: "SoundLoad"
sidebar_label: "SoundLoad"
---

## SoundLoad (फ़ंक्शन)

### प्रारूप

**soundload** ( *फ़ाइल_नाम* )\
**soundload** ( *url* )\
**soundload** ( *आवृत्ति*, *अवधि* )\
**soundload** ( [ऐरे\[](./arrays.md)\] )

[स्ट्रिंग_व्यंजक](./stringexpressions.md) लौटाता है

### विवरण

बिना बजाए पहले से एक दोबारा इस्तेमाल होने वाला ध्वनि संसाधन बनाता है। फ़ाइल **एक बार** पूरी मेमोरी में पढ़ी जाती है (या URL डाउनलोड होता है), बाइट एक हैंडल के नीचे रखे जाते हैं, और वह हैंडल स्ट्रिंग के रूप में लौटाया जाता है। कुछ बजता नहीं और कोई प्लेयर इंस्टेंस नहीं बनता।

लौटी संसाधन स्ट्रिंग [Sound](./sound.md), [SoundPlay](./soundplay.md) या [SoundPlayer](./soundplayer.md) को दी जा सकती है, ताकि वही ध्वनि हर बार फिर से पढ़नी या लानी न पड़े। खेल के लूप में बार-बार बजने वाले ध्वनि प्रभाव, या ऐसे URL के लिए जिसे आप दोबारा डाउनलोड नहीं करना चाहते, यही सही औज़ार है। क़ीमत यह है कि बाइट मेमोरी में बने रहते हैं।

- **soundload(** *फ़ाइल_नाम* **)** — किसी स्थानीय फ़ाइल पथ से लोड करता है।
- **soundload(** *url* **)** — http, https या ftp URL से लोड करता है।
- **soundload(** *आवृत्ति*, *अवधि* **)** — एक टोन संसाधन बनाता है (आवृत्ति Hz में, अवधि मिलीसेकंड में)। आवृत्ति/अवधि जोड़ों वाला ऐरे भी स्वीकार है।

अगर फ़ाइल न मिले या लाई न जा सके, तो खाली स्ट्रिंग लौटती है और ERROR_SOUNDFILE आती है।

### उदाहरण

    boing$ = soundload("bounce.mp3")
    for n = 1 to 3
        soundplay boing$    # हर बार सीधे RAM से बजता है
        pause 1.0
    next n

### यह भी देखें

[Sound](./sound.md), [SoundLength](./soundlength.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
