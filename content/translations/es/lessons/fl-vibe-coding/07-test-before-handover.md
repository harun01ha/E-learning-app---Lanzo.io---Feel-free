---
slug: test-before-handover
title: "Prueba antes de entregar: móvil, velocidad, enlaces, privacidad"
summary: Una prueba completa de una web antes de entregarla, con herramientas gratuitas para comprobar la velocidad, el diseño en móvil, los enlaces rotos, la accesibilidad básica y que no se exponga nada privado.
outcome: Tienes una lista de pruebas reutilizable y tu web de práctica la supera.
estCostText: Gratis
---

::: why
Las webs hechas con IA suelen verse perfectas en el constructor y fallar en un móvil real o en un navegador antiguo. Los clientes encuentran esos errores delante de sus propios clientes. Probar es lo que te hace un profesional y no alguien que solo pulsa "generar".
:::

## La lista de pruebas

### Aspecto y funcionamiento

- Cada página en un móvil pequeño, un móvil grande, una tableta y un portátil
- Al menos dos navegadores (por ejemplo Chrome y Safari)
- Cada botón y enlace lleva al sitio correcto
- El menú se abre y se cierra en el móvil
- Los formularios se envían y muestran un mensaje de agradecimiento

### Velocidad

- Pasa cada página principal por **PageSpeed Insights** (la herramienta gratuita de Google en pagespeed.web.dev). Presta más atención al resultado en móvil.
- Arregla los problemas habituales: imágenes enormes (comprímelas), demasiadas animaciones, vídeos grandes que se reproducen solos.

### Accesibilidad básica (buena práctica para todos)

- Texto legible: suficientemente grande y con buen contraste con el fondo
- Cada imagen tiene una descripción corta en texto (texto alternativo)
- La web se puede usar solo con el teclado (la tecla Tab recorre enlaces y botones)
- Los botones dicen lo que hacen ("Reserva una primera visita", no "Haz clic aquí")

### Privacidad y seguridad

- Ninguna clave secreta visible en el código de la página (abre la página, clic derecho, "Ver código fuente" y busca "key" y "secret")
- Los formularios solo envían datos al cliente
- No queda visible ningún dato de prueba, página de prueba ni dato personal tuyo
- Si hay una base de datos, un desconocido no puede leer datos que no debería (solo en proyectos ámbar/rojos)

### Contenido

- Ortografía y gramática revisadas
- Todos los datos (precios, horarios, direcciones) aprobados por el cliente
- Sin texto de relleno como "Lorem ipsum"

::: callout tip
Pide también ayuda a la IA para probar: "Actúa como un probador estricto. Haz una lista de 20 cosas que podrían fallar o confundir a un visitante en esta página." Luego comprueba cada una tú mismo.
:::

::: callout mistake
Probar solo en tu propio portátil. La mayoría de los visitantes de las webs de pequeños negocios usan el móvil.
:::

## Hazlo, paso a paso

::: step 1. Prueba en el móvil

1. Abre cada página en un móvil.
2. Revisa los botones, los menús y los formularios.
3. Arregla los problemas de diseño.

**Sabrás que funcionó cuando** cada página funcione en un móvil.
:::

::: step 2. Prueba la velocidad y los enlaces

1. Pasa las páginas principales por PageSpeed Insights (pagespeed.web.dev), fijándote sobre todo en el móvil.
2. Haz clic en cada enlace.
3. Arregla los enlaces rotos y las imágenes pesadas.

**Sabrás que funcionó cuando** la velocidad esté revisada y no haya enlaces rotos.
:::

::: step 3. Prueba la accesibilidad y la privacidad

1. Revisa el tamaño del texto, el contraste y el texto alternativo de las imágenes.
2. Revisa las notas de privacidad y que no haya secretos en el código.
3. Revisa la ortografía del contenido.

**Sabrás que funcionó cuando** pasen las pruebas de accesibilidad y privacidad.
:::

::: step 4. Pide a la IA que ayude a probar

1. Pregunta: "Actúa como un probador estricto. Haz una lista de 20 cosas que podrían fallar."
2. Comprueba cada una tú mismo.
3. Guarda la lista de pruebas.

**Sabrás que funcionó cuando** la lista de pruebas esté guardada.
:::

## Si algo sale mal

- **Puntuación baja en móvil:** comprime las imágenes.
- **Enlace roto:** arréglalo o quítalo.
- **Poco contraste:** oscurece el texto.
- **La prueba con IA no encuentra nada:** prueba a mano.

::: checklist La web de práctica lo supera

- Funciona en cuatro tamaños de pantalla y dos navegadores
- Velocidad en móvil revisada y problemas grandes arreglados
- Accesibilidad básica hecha
- No hay secretos ni datos de prueba visibles
  :::

::: assignment note Guarda tu lista de pruebas
Copia esta lista en tu propia plantilla. Pásala por tu web de práctica y anota todo lo que arreglaste. La usarás en cada proyecto de cliente.
:::
