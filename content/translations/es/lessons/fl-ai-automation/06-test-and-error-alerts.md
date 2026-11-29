---
slug: automation-testing-error-alerts
title: Pruebas, alertas de error y qué pasa cuando algo se rompe
summary: Cómo probar bien una automatización, configurar alertas para enterarte de los fallos, manejar aplicaciones que cambian y planificar qué hace el cliente cuando algo se detiene.
outcome: Tu automatización de práctica tiene una alerta de error y un plan escrito de "qué hacer si se rompe".
estCostText: Gratis
---

::: why
Las automatizaciones se rompen: cambia una contraseña, se actualiza una aplicación, un formulario recibe un campo nuevo. Un fallo silencioso significa clientes potenciales o pedidos perdidos, y el cliente se entera semanas después. Las alertas y un plan claro convierten un desastre en un arreglo de cinco minutos, y son una razón por la que los clientes te pagan cada mes.
:::

## Prueba bien

| Prueba           | Qué comprobar                                                       |
| ---------------- | ------------------------------------------------------------------- |
| Caso normal      | Una entrada típica pasa por todos los pasos correctamente           |
| Datos que faltan | Los campos vacíos no la rompen ni envían emails raros               |
| Datos extraños   | Texto muy largo, emojis, otros idiomas, formato de email incorrecto |
| Duplicados       | La misma entrada dos veces no crea dos filas ni dos emails          |
| Volumen          | Diez entradas a la vez pasan todas                                  |
| Paso de IA       | 20 ejemplos probados y errores contados (lección 4)                 |

## Alertas de error

- Activa las **notificaciones de error** de la herramienta para que las ejecuciones fallidas te avisen a ti y al cliente por email o mensaje.
- En n8n, configura un **flujo de errores** que envíe una alerta con el nombre del flujo y el error.
- Añade un **latido semanal** (heartbeat): una pequeña automatización que confirma "X entradas procesadas esta semana". Si deja de llegar, algo va mal.

## Cuando las aplicaciones cambian

Las aplicaciones conectadas cambian sus campos y sus accesos. Causas comunes de fallo:

- Conexiones caducadas (vuelve a conectar la cuenta)
- Columnas de la hoja de cálculo o campos del formulario con otro nombre
- Alcanzar el límite mensual de tareas del plan
- Alcanzar el límite de gasto del proveedor de IA

## El plan de "qué hacer si se rompe"

Escríbelo para cada automatización de cliente:

1. Quién recibe la alerta.
2. Qué hace el cliente a mano mientras tanto ("revisar el buzón del formulario cada día").
3. Cómo contactar contigo y tu tiempo de respuesta (según tu plan de cuidado).
4. Cómo pausar la automatización.

::: callout mistake
Crear una automatización y no volver a mirarla nunca. Revisa el historial de ejecuciones de cada automatización de cliente al menos una vez al mes, u ofrécelo como parte de un plan de cuidado.
:::

## Hazlo, paso a paso

::: step 1. Prueba bien

1. Prueba entradas normales, campos vacíos, formatos incorrectos y texto muy largo.
2. Prueba el paso de IA con 20 ejemplos.
3. Anota los resultados en una hoja de pruebas.

**Sabrás que funcionó cuando** exista una hoja de pruebas con resultados.
:::

::: step 2. Añade una alerta de error

1. Activa las notificaciones de error de la herramienta para que las ejecuciones fallidas te avisen a ti y al cliente por email.
2. En n8n, configura un flujo de errores que envíe el nombre del flujo y el error.
3. Añade un latido semanal: "X entradas procesadas esta semana".

**Sabrás que funcionó cuando** estén configurados una alerta de error y un latido.
:::

::: step 3. Escribe el plan de "qué hacer si se rompe"

1. Quién recibe la alerta; qué hace el cliente a mano mientras tanto.
2. Cómo contactar contigo y tu tiempo de respuesta.
3. Cómo pausar la automatización.

**Sabrás que funcionó cuando** el plan esté escrito.
:::

::: step 4. Revisa después de cambios en las aplicaciones

1. Ten en cuenta que las aplicaciones cambian sus campos.
2. Haz una prueba cada mes.
3. Actualiza el plan.

**Sabrás que funcionó cuando** tengas una prueba mensual en tu calendario.
:::

## Si algo sale mal

- **No llegó ninguna alerta pero falló:** revisa la configuración de notificaciones.
- **El latido se detuvo:** revisa el historial de ejecuciones.
- **El cliente se agobia:** sigue el plan.
- **Una aplicación cambió un campo:** vuelve a asignarlo y prueba otra vez.

::: checklist Listo para uso real

- Las seis pruebas hechas
- Notificaciones de error activadas
- Latido semanal configurado
- Plan de "qué hacer si se rompe" escrito
  :::

::: assignment note Rómpela a propósito
Cambia el nombre de una columna en tu hoja de cálculo de práctica. Comprueba que llega la alerta de error y luego arréglalo. Anota cuánto tardó el arreglo.
:::
