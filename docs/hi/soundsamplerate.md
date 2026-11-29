---
title: "SoundSampleRate"
sidebar_label: "SoundSampleRate"
---

## SoundSampleRate (फ़ंक्शन)

### प्रारूप

**soundsamplerate**

[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

ऑडियो बनाने और बजाने के लिए ध्वनि प्रणाली द्वारा इस्तेमाल की जाने वाली नमूना दर, प्रति सेकंड नमूनों (Hz) में, लौटाता है। [SoundLoadRaw](./soundloadraw.md) को दिए गए कच्चे नमूना मान और [SoundWaveform](./soundwaveform.md) की कस्टम तरंगें इसी दर पर बजती हैं — इस दर पर हर नमूने का एक ऐरे तत्व।

### उदाहरण

    rem 440 Hz साइन तरंग का एक सेकंड कच्चे नमूनों के रूप में बनाएँ
    sr = soundsamplerate
    dim wave(sr)
    for i = 0 to sr - 1
        wave[i] = sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### यह भी देखें

[Sound](./sound.md), [SoundLoadRaw](./soundloadraw.md), [SoundWaveform](./soundwaveform.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
