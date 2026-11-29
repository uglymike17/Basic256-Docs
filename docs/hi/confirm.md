---
title: "Confirm"
sidebar_label: "Confirm"
---

## Confirm (फ़ंक्शन)

### प्रारूप

**confirm** ( [संदेश](./expressions.md) )\
**confirm** ( [संदेश](./expressions.md), [बूलियन_व्यंजक](./booleanexpressions.md))

[बूलियन_व्यंजक](./booleanexpressions.md) लौटाता है

### विवरण

यह फ़ंक्शन “Yes” और “No” बटनों वाला एक संदेश बॉक्स दिखाता है। उपयोगकर्ता “Yes” चुने तो सत्य और “No” चुने तो असत्य लौटता है। दूसरे आर्ग्युमेंट को true या false देकर आप डिफ़ॉल्ट बटन तय कर सकते हैं।

### उदाहरण

    ans = confirm("Do you wish to continue")
    if ans then
       print "continue on"
    else
       print "end everything"
       end
    end if

यह बनाता है:\
![Confirm](@site/static/img/wiki/confirm.png)

### यह भी देखें

[Alert](./alert.md), [Confirm](./confirm.md), [Input](./input.md), [Input Float](./input.md), [Input Integer](./input.md), [Input String](./input.md), [Key](./key.md), [Keypressed](./keypressed.md), [Prompt](./prompt.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.9.42 | इस संस्करण में नया |
