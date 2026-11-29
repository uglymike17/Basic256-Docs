---
title: "Sound"
sidebar_label: "Sound"
---

## Sound (स्टेटमेंट)

### प्रारूप

**sound** *आवृत्ति*, *अवधि*\
**sound** ( *आवृत्ति*, *अवधि* )\
**sound** [ऐरे\[](./arrays.md)\]\
**sound** ( [ऐरे\[](./arrays.md)\] )\
**sound** [{ आवृत्ति1, अवधि1, आवृत्ति2, अवधि2, ... }](./lists.md)\
**sound** *फ़ाइल_नाम*\
**sound** *url*\
**sound** *संसाधन*\
**sound** *प्लेयर#*

#### बहुस्वरीय ध्वनियाँ

**sound** [ऐरे\[,](./arrays.md)\]\
**sound** ( [ऐरे\[,](./arrays.md)\] )\
**sound** [{ { आवृत्ति1, अवधि1 }, { आवृत्ति2, अवधि2 }, ... }](./lists.md)

### विवरण

कंप्यूटर के स्पीकरों से ध्वनि बजाता है। आवृत्ति Hz में और अवधि मिलीसेकंड में (एक सेकंड में 1000) दी जाती है। आवृत्ति और अवधि वाला ऐरे या सूची भी दी जा सकती है। इससे लगातार कई ध्वनियाँ बजाते समय उनके बीच की खटखट ख़त्म हो जाती है।

एक-आयामी ऐरे और सूचियों में सम संख्या में मान होने चाहिए। दो-आयामी ऐरे में कितनी भी पंक्तियाँ हो सकती हैं पर दो स्तंभ होने चाहिए।

किसी मीडिया *फ़ाइल_नाम* या *url*, [SoundLoad](./soundload.md) से मिली *संसाधन* स्ट्रिंग, या [SoundPlayer](./soundplayer.md) से मिला *प्लेयर#* भी दिया जा सकता है। **Sound** [SoundPlay](./soundplay.md) का रोकने वाला (blocking) जुड़वाँ है — वही आर्ग्युमेंट, पर अगली पंक्ति चलने से पहले बजना पूरा होने का इंतज़ार करता है।

### यह भी देखें

[Say](./say.md), [SoundLength](./soundlength.md), [SoundLoad](./soundload.md), [SoundPause](./soundpause.md), [SoundPlay](./soundplay.md), [SoundPlayer](./soundplayer.md), [SoundPosition](./soundposition.md), [SoundSeek](./soundseek.md), [SoundState](./soundstate.md), [SoundStop](./soundstop.md), [SoundVolume](./soundvolume.md), [SoundWait](./soundwait.md), [Volume](./volume.md)

### इतिहास

|  |  |
|----|----|
| 0.9.5g | LINUX सिस्टमों के लिए ध्वनि समर्थन जोड़ा गया |
| 0.9.5h | Windows ध्वनि डिफ़ॉल्ट ध्वनि उपकरण इस्तेमाल करने लगी |
| 1.99.99.55 | दो-आयामी सूची समर्थन जोड़ा गया |
| 1.99.99.72 | बहुस्वरीय ध्वनियाँ जोड़ी गईं और ऐरे चरों पर \[\] अब ज़रूरी है |
