---
slug: thinking-in-automations
title: "Pensar en automatizaciones: disparador, pasos, resultado"
summary: Cómo dibujar un proceso de negocio en papel, detectar qué partes merece la pena automatizar y entender qué son las API y los webhooks con palabras simples, antes de abrir ninguna herramienta.
outcome: Sabes describir un proceso real como disparador, pasos y resultado, y marcar qué pasos automatizar.
estCostText: Gratis
---

::: why
La mayoría de los proyectos de automatización fallan antes de abrir ninguna herramienta: no se entendió el proceso o se automatizó el paso equivocado. Dibujar el proceso primero es rápido, y además es justo lo que los clientes pagan: alguien que entiende su negocio lo bastante bien como para mejorarlo.
:::

## Dibuja primero el proceso

Pide al cliente que te explique la tarea mientras tú escribes cada paso. Ejemplo (consultas mayoristas de una tienda online):

1. Llega una consulta por el formulario de la web. (**Disparador**)
2. El dueño la lee y decide si es un comprador mayorista de verdad.
3. El dueño copia nombre, empresa, país y cantidad en una hoja de cálculo.
4. El dueño envía por email la lista de precios para mayoristas.
5. El dueño pone un recordatorio para hacer seguimiento a los 5 días.
6. Resultado: el comprador tiene los precios; el dueño tiene un registro y un recordatorio.

## Qué pasos automatizar

Merece la pena automatizar un paso cuando es:

- **Repetido** con frecuencia (varias veces por semana o más)
- **Basado en reglas** (la misma acción cada vez) o **de criterio, que la IA puede hacer bien si se revisa** (clasificar mensajes)
- **Aburrido y propenso a errores** para una persona (copiar datos)

Mantén a una persona en el proceso en los pasos donde un error sale caro o donde importa la relación (presupuestos grandes, quejas).

En el ejemplo: los pasos 3, 4 y 5 son automatizaciones fáciles basadas en reglas; el paso 2 puede ser un paso de IA con aprobación del dueño; nada debería enviar un presupuesto final sin que el dueño lo revise.

::: image fl-ai-automation-01-d.png
El ejemplo de la consulta mayorista: disparador, pasos a automatizar, el paso que revisa una persona y el resultado.
:::

## API y webhooks con palabras simples

- **API:** una puerta que una aplicación abre para que otras aplicaciones puedan leer o enviar información, usando una clave. Las herramientas de automatización usan esas puertas por ti.
- **Webhook:** una aplicación llama a la puerta de tu automatización en el momento en que pasa algo ("¡pedido nuevo!"), en lugar de que tu automatización lo compruebe cada pocos minutos.
- **Polling (consulta periódica):** tu automatización revisa una aplicación cada pocos minutos por si hay algo nuevo. Es más simple, pero más lento.

No necesitas programar nada de esto. Necesitas saber que existe y que cada conexión necesita un permiso (un acceso o una clave) que hay que guardar bien.

::: callout tip
Antes de presupuestar, mide: ¿cuántas veces por semana ocurre esto y cuánto tarda cada vez? "Esto te ahorra 3 horas a la semana" vende mejor que "voy a crear una automatización".
:::

## Hazlo, paso a paso

::: step 1. Dibuja un proceso real

1. Elige un proceso que un negocio haga a menudo, por ejemplo gestionar una consulta mayorista que llega por un formulario web.
2. Escribe todos los pasos en orden, como en el ejemplo de la lección: llega la consulta (disparador), el dueño la lee, copia los datos a una hoja, envía la lista de precios por email y pone un recordatorio de seguimiento.
3. Escribe el resultado al final: "el comprador tiene los precios; el dueño tiene un registro y un recordatorio".

**Sabrás que funcionó cuando** el proceso esté escrito en pasos numerados, desde el disparador hasta el resultado.
:::

::: step 2. Marca los pasos a automatizar

1. Marca los pasos que se repiten a menudo, que siguen reglas o que son aburridos y propensos a errores, como copiar datos.
2. Marca con "IA + aprobación humana" los pasos de criterio que la IA puede hacer con revisión, como clasificar mensajes.
3. Marca los pasos que deben seguir siendo humanos, como enviar un presupuesto final.

**Sabrás que funcionó cuando** cada paso esté marcado como automatizar, IA con aprobación o humano.
:::

::: step 3. Escribe el disparador y el resultado

1. Escribe el disparador en una línea, por ejemplo "nueva respuesta del formulario".
2. Escribe en una línea el resultado que quiere el dueño.
3. Calcula el tiempo ahorrado por semana, por ejemplo 15 consultas x 10 minutos = 2,5 horas.

**Sabrás que funcionó cuando** estén escritos el disparador, el resultado y el tiempo ahorrado.
:::

::: step 4. Dibújalo de forma simple

1. Dibuja cajas y flechas en papel o en una herramienta gratuita como Excalidraw.
2. Escribe en cada caja la aplicación que usa (formulario, hoja, email).
3. Guarda el dibujo para construir la automatización en la próxima lección.

**Sabrás que funcionó cuando** exista un dibujo simple de la automatización.
:::

## Si algo sale mal

- **El proceso tiene demasiados pasos:** automatiza primero los 2 o 3 que más se repiten.
- **El dueño no sabe describir los pasos:** míralo hacerlo una vez y anótalo.
- **Todo requiere criterio:** empieza copiando datos, que es la victoria más segura.
- **No estás seguro de que merezca la pena:** si ocurre menos de una vez por semana, quizá no.

::: checklist Antes de continuar

- Sé dibujar un proceso en pasos numerados
- Sé qué pasos merece la pena automatizar
- Sé qué son una API, un webhook y el polling
  :::

::: assignment note Dibuja un proceso
Elige una tarea repetida de tu vida o de un negocio que conozcas (facturas, altas, pedidos). Dibuja todos los pasos, marca el disparador y el resultado, y rodea los pasos que automatizarías. Calcula el tiempo semanal que se va en ella.
:::
