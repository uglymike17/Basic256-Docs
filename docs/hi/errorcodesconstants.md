---
title: "त्रुटि कोड स्थिरांक"
sidebar_label: "त्रुटि कोड स्थिरांक"
---

## त्रुटि कोड स्थिरांक

हर त्रुटि और चेतावनी नंबर का एक नाम है, जैसे ERROR_DIVZERO (50) या WARNING_VARNOTASSIGNED (65549)। इनमें से ज़्यादातर नाम BASIC-256 में स्थिरांक भी हैं, इसलिए प्रोग्राम [LastError](./lasterror.md) की तुलना नंबर की जगह नाम से कर सकता है। सभी स्थिरांकों की तरह इन्हें छोटे अक्षरों में लिखा जा सकता है।

नंबरों, नामों और संदेशों की पूरी सूची [त्रुटि कोड](./errorcodes.md) पृष्ठ पर है। वहाँ † वाले नामों का केवल नंबर है, स्थिरांक नहीं।

### उदाहरण

    try
       print 1 / 0
    catch
       if lasterror = error_divzero then print "division by zero"
    end try
    print error_divzero
    print warning_varnotassigned

यह दिखाएगा:

    division by zero
    50
    65549

### यह भी देखें

[त्रुटि कोड](./errorcodes.md), [Lasterror](./lasterror.md), [Lasterrorextra](./lasterrorextra.md), [Lasterrorline](./lasterrorline.md), [Lasterrormessage](./lasterrormessage.md), [Offerror](./offerror.md), [Onerror](./onerror.md), [ThrowError](./throwerror.md), [Try / Catch / EndTry](./try.md)

### इतिहास

|         |                           |
|---------|---------------------------|
| 2.0.0.0 | प्रलेखन में जोड़ा गया     |
