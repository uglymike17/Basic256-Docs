---
title: "Getsetting"
sidebar_label: "Getsetting"
---

## GetSetting (Función)

### Formato

**getsetting** ( [nombre_del_programa](./stringexpressions.md), [nombre_de_la_clave](./stringexpressions.md) )

devuelve [expresión_cadena](./stringexpressions.md)

### Descripción

Lee un ajuste del registro del sistema (o de otro almacenamiento persistente). Esta función necesita [nombre_del_programa](./stringexpressions.md) y [nombre_de_la_clave](./stringexpressions.md) para acceder a un ajuste guardado antes. Si el ajuste pedido no se ha guardado nunca, se devuelve la cadena vacía “”.

El valor guardado estará disponible para otros programas de BASIC-256 y debería seguir disponible durante mucho tiempo.

Esta instrucción puede estar desactivada por posibles problemas de seguridad del sistema. Su disponibilidad se configura en el IDE en el menú Editar\>Preferencias.

### Véase también

[SetSetting](./setsetting.md)

### Ejemplo

    setsetting "thisprogram", "testsetting", "value of setting"
    print getsetting("thisprogram", "testsetting")

mostrará

    value of setting

### Nuevo en la versión

0.9.6.38
