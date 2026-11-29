---
title: "Pause"
sidebar_label: "Pause"
---

## Pause (स्टेटमेंट)

### प्रारूप

**pause** [संख्यात्मक_व्यंजक](./numericexpressions.md)\
**pause** ([संख्यात्मक_व्यंजक](./numericexpressions.md))

### विवरण

दिए गए सेकंड तक प्रोग्राम का चलना रोकता है। सेकंड का मान दशमलव हो सकता है, इसलिए सेकंड से कम की सटीकता संभव है।

इंतज़ार एक तय पल तक मापा जाता है, इसलिए **pause** कभी जल्दी नहीं लौटता और लगभग एक मिलीसेकंड तक सटीक है। किसी भी कंप्यूटर पर सोना (sleep) बिल्कुल सटीक नहीं होता -- व्यस्त मशीन प्रोग्राम को थोड़ा देर से वापस दे सकती है -- पर यह देरी कई pause में जमा नहीं होती, क्योंकि हर एक अपने शुरू होने के समय से मापा जाता है, पिछले के ख़त्म होने से नहीं।

शून्य या उससे कम का pause कुछ नहीं करता। एक दिन तक की कोई भी अवधि का इंतज़ार किया जाता है।

रोकें (Stop) बटन दबाने पर **pause** में बैठा प्रोग्राम pause पूरा होने का इंतज़ार किए बिना तुरंत ख़त्म हो जाता है।

ड्रॉइंग लूप की गति तय करने के लिए **pause** के बजाय [FrameRate](./framerate.md) इस्तेमाल करें। **pause** एक अवधि *तक* रुकता है, इसलिए **pause** 1/60 पर ख़त्म होने वाला लूप एक फ़्रेम की ड्रॉइंग *और* एक सेकंड का साठवाँ भाग लेता है और हमेशा प्रति सेकंड साठ फ़्रेम से धीमा चलता है। [FrameRate](./framerate.md) अगले फ़्रेम के समय *तक* रुकता है, जो ड्रॉइंग के समय को गिनता है।

### उदाहरण

    print "Starting the wait"
    pause 0.5
    print "Half a second later"

### यह भी देखें

[Begin Case / Case / End Case](./case.md), [Call](./call.md), [Continue Do](./continuedo.md), [Continue For](./continuefor.md), [Continue While](./continuewhile.md), [Do / Until](./do.md), [End](./end.md), [Exit Do](./exitdo.md), [Exit For](./exitfor.md), [Exit While](./exitwhile.md), [For / Next](./for.md), [For Each / Next](./foreach.md), [FrameRate](./framerate.md), [Function](./function.md), [Global](./global.md), [Goto](./goto.md), [Gosub](./gosub.md), [If Then](./if.md), [Msec](./msec.md), [Pause](./pause.md), [Ref](./ref.md), [Rem](./rem.md), [Return](./return.md), [Subroutine](./subroutine.md), [While / End While](./while.md)

### इतिहास

|         |                                                                    |
|---------|--------------------------------------------------------------------|
| 2.2     | तय पल तक रुकता है, इसलिए अब छोटा नहीं पड़ता, और Stop इसे रोक देता है। |
