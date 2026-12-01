---
title: "Imgsave"
sidebar_label: "Imgsave"
---

## ImgSave

### Formato

**imgsave** [nome_do_ficheiro](./stringexpressions.md)\
**imgsave** ( [nome_do_ficheiro](./stringexpressions.md) )\
**imgsave** [nome_do_ficheiro](./stringexpressions.md), [tipo_de_imagem](./stringexpressions.md)\
**imgsave** ( [nome_do_ficheiro](./stringexpressions.md), [tipo_de_imagem](./stringexpressions.md) )

### Descrição

Guarda a área de gráficos atual num ficheiro de imagem.\
Por predefinição, a imagem é guardada como ficheiro Portable Network Graphics (PNG). Pode, opcionalmente, indicar o tipo de imagem “BMP”, “JPG”, “JPEG” ou “PNG”.

| Valores devolvidos |       |
|---------------|-------|
| Constante     | Valor |
| IMAGETYPE_BMP | “BMP” |
| IMAGETYPE_JPG | “JPG” |
| IMAGETYPE_PNG | “PNG” |

Por vezes, as imagens são guardadas com um preenchimento “preto” nas zonas do ecrã onde nada foi desenhado. Isto acontece porque a instrução [CLG](./clg.md) põe o fundo com a cor “clear” (transparente). Quando a imagem é guardada, a transparência passa a preto. Mude a instrução CLG para o seguinte:

    clg white

### Exemplo

    clg white
    for t = 0 to 100
       color rand()*256, rand()* 256, rand()*256
       rect rand()*graphwidth, rand()*graphheight,rand()*graphwidth, rand()*graphheight
    next t
    imgsave "testimgsave1.png"
    imgsave "testimgsave2.jpg", "jpg"

### Permissões

O ficheiro que está a ser escrito é verificado. Guardar na pasta do próprio programa, ou abaixo dela, acontece sem perguntas; guardar noutro sítio do computador pede autorização ao utilizador, e a instrução falha com `ERROR_PERMISSION` se esta for recusada. Veja [Permissões de ficheiros e pastas](./filepermissions.md).

### Ver também

[Imgload](./imgload.md), [Imgsave](./imgsave.md)

### Histórico

|            |                       |
|------------|-----------------------|
| 0.9.6.45 | Novo nesta versão |
| 1.99.99.58 | Acrescentadas as constantes com nome |
