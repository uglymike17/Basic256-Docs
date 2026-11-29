---
title: "SoundLoadRaw"
sidebar_label: "SoundLoadRaw"
---

## SoundLoadRaw (फ़ंक्शन)

### प्रारूप

**soundloadraw** ( [ऐरे\[](./arrays.md)\] )

[स्ट्रिंग_व्यंजक](./stringexpressions.md) लौटाता है

### विवरण

कच्चे ऑडियो नमूनों से सीधे एक ध्वनि संसाधन बनाता है और उसका संसाधन हैंडल (एक स्ट्रिंग) लौटाता है, जिसे फिर [Sound](./sound.md), [SoundPlay](./soundplay.md) या [SoundPlayer](./soundplayer.md) को दिया जा सकता है।

आर्ग्युमेंट नमूना आयामों का एक-आयामी ऐरे है। हर मान **-1.0 और 1.0** के बीच होना चाहिए (इस सीमा के बाहर के मान सीमा में लाए जाते हैं)। नमूने [SoundSampleRate](./soundsamplerate.md) द्वारा बताई गई दर पर बजते हैं — इसलिए *N* नमूने *N* / soundsamplerate सेकंड का ऑडियो देते हैं।

ध्वनि बनाने का यह सबसे निचले स्तर का तरीका है: आप हर नमूना देकर ठीक-ठीक तरंग देते हैं। बनाई गई *ध्वनियों* को आकार देने के लिए [SoundWaveform](./soundwaveform.md), [SoundEnvelope](./soundenvelope.md) और [SoundHarmonics](./soundharmonics.md) देखें।

### उदाहरण

    rem आधे सेकंड का 440 Hz साइन टोन
    sr = soundsamplerate
    n = sr / 2
    dim wave(n)
    for i = 0 to n - 1
        wave[i] = 0.8 * sin(2 * pi * 440 * i / sr)
    next i
    tone$ = soundloadraw(wave[])
    sound tone$

### यह भी देखें

[Sound](./sound.md), [SoundLoad](./soundload.md), [SoundPlay](./soundplay.md), [SoundSampleRate](./soundsamplerate.md), [SoundWaveform](./soundwaveform.md)

### उपलब्धता

BASIC-256 2.0 और बाद के संस्करण। [BASIC-256 v2.1 निरंतरता परियोजना](https://github.com/uglymike17/basic256) से प्रलेखित।
