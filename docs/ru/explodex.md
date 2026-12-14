---
title: "Explodex"
sidebar_label: "Explodex"
---

## Explodex (Функция)

### Формат

переменная = **explodex** ( [строковое_выражение](./stringexpressions.md) , [регулярное_выражение](./regularexpressions.md) )

возвращает [список](./lists.md) строк, который нужно присвоить [переменной](./variables.md) или использовать везде, где допустим список.

### Описание

Разбивает [строковое_выражение](./stringexpressions.md) на подстроки везде, где встречается [регулярное_выражение](./regularexpressions.md). Подстроки сохраняются в массиве, указанном в операторе присваивания. Размер массива меняется ровно так, чтобы вместить все подстроки. В отличие от EXPLODE, EXPLODEX позволяет не обращать внимания на отдельные варианты (регистр, написание и т. д.), см. пример ниже ”\[Aa\]\[Nn\]\[Dd\]”.

Если регулярное выражение содержит группы захвата (в круглых скобках), возвращаемый массив содержит в элементе с индексом 0 всю строку, совпавшую с регулярным выражением, а в следующих элементах — каждую захваченную группу.

### Пример

    # разбить по регулярному выражению //[,]* //
    a$ = "We all live in a yellow submarine, yellow submarine, yellow, submarine."
    w$ = explodex(a$,"[,]* ")
    for t = 0 to w$[?]-1
       print "w$["+t+"]=" + w$[t]
    next t

    # разбить по регулярному выражению //[Aa][Nn][Dd]//
    a$="1 and 2 AND 3 and 5 aND 99 AND 8.88 aNd 6.45"
    n = explodex(a$,"[Aa][Nn][Dd]")
    for t = 0 to n[?]-1
       print "n["+t+"]=" + n[t]
    next t

выведет

    We all live in a yellow submarine.
    w$[0]=We
    w$[1]=all
    w$[2]=live
    w$[3]=in
    w$[4]=a
    w$[5]=yellow
    w$[6]=submarine
    w$[7]=yellow
    w$[8]=submarine
    w$[9]=yellow
    w$[10]=submarine.
    n[0]=1
    n[1]=2
    n[2]=3
    n[3]=5
    n[4]=99
    n[5]=8.88
    n[6]=6.45

### Примечания

По умолчанию регулярные выражения «жадные». Это поведение можно изменить оператором [RegexMinimal](./regexminimal.md).

### См. также

[Asc](./asc.md), [Chr](./chr.md), [Count](./count.md), [Countx](./countx.md), [Explode](./explode.md), [Explodex](./explodex.md), [Implode](./implode.md), [Instr](./instr.md), [Instrx](./instrx.md), [Left](./left.md), [Length](./length.md), [Ljust](./ljust.md), [Lower](./lower.md), [LTrim](./ltrim.md), [MD5](./md5.md), [Mid](./mid.md), [Midx](./midx.md), [Replace](./replace.md), [Replacex](./replacex.md), [Right](./right.md), [Rjust](./rjust.md), [RTrim](./rtrim.md), [Serialize](./serialize.md), [String](./string.md), [Trim](./trim.md), [Unserialize](./unserialize.md), [Upper](./upper.md), [Zfill](./zfill.md)

### История

|            |                                                          |
|------------|----------------------------------------------------------|
| 0.9.6.56   | Новое в этой версии |
| 1.99.99.9  | Добавлен захват групп в регулярных выражениях |
| 1.99.99.55 | explode теперь можно использовать везде, где допустим список |
