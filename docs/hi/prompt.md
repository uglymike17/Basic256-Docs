---
title: "Prompt"
sidebar_label: "Prompt"
---

## Prompt (फ़ंक्शन)

### प्रारूप

**prompt** ( [संदेश](./expressions.md) )\
**prompt** ( [संदेश](./expressions.md) , *डिफ़ॉल्ट_व्यंजक*)

[स्ट्रिंग_व्यंजक](./stringexpressions.md) लौटाता है

### विवरण

यह फ़ंक्शन एक इनपुट बॉक्स वाला संदेश बॉक्स दिखाता है और उपयोगकर्ता ने बॉक्स में जो टाइप किया उसे स्ट्रिंग के रूप में लौटाता है। दूसरा स्ट्रिंग आर्ग्युमेंट देकर डिफ़ॉल्ट मान तय किया जा सकता है।

### उदाहरण

    a$ = prompt("What state do you live?","KY")
    if a$ = "KY" then
       print "Kentucky."
    else
       print "Somewhere Else"
    end if

यह बनाता है:\
![Prompt](@site/static/img/wiki/prompt.png)

### यह भी देखें

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### इतिहास

|          |                           |
|----------|---------------------------|
| 0.9.9.42 | स्टेटमेंट जोड़ा गया       |
