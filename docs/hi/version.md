---
title: "Version"
sidebar_label: "Version"
---

## Version (फ़ंक्शन)

### प्रारूप

**version**\
**version** ( )\
[पूर्णांक_व्यंजक](./integerexpressions.md) लौटाता है

### विवरण

अभी चल रहे BASIC-256 वातावरण के संस्करण नंबर को दर्शाने वाली एक पूर्णांक संख्या लौटाता है।

यह संख्या चार भागों वाले संस्करण को `major * 1000000 + minor * 10000 + patch * 100 + sub` के रूप में दर्ज करती है, इसलिए BASIC-256 2.1.0.0 2010000 लौटाता है।

### उदाहरण

    print "You are using version " + version()

यह कुछ ऐसा दिखाएगा:

    You are using version 2010000

### यह भी देखें

[EditVisible](./editvisible.md), [GraphToolBarVisible](./graphtoolbarvisible.md), [GraphVisible](./graphvisible.md), [Include](./include.md),[MainToolbarVisible](./maintoolbarvisible.md), [Maximize](./maximize.md), [OutputToolBarVisible](./outputtoolbarvisible.md), [OutputVisible](./outputvisible.md), [RegexMinimal](./regexminimal.md), [Ostype](./ostype.md), [System](./system.md), [Version](./version.md)

### इतिहास

|          |                |
|----------|----------------|
| 0.9.9.32 | इस संस्करण में नया |
