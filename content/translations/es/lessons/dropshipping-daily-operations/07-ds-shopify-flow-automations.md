---
slug: ds-shopify-flow-automations
title: "Automatizaciones con Shopify Flow"
summary: "Usa Shopify Flow para etiquetar pedidos de riesgo, avisarte de pedidos grandes y ocultar productos agotados, sin apps extra."
outcome: "Tienes tres flujos de Shopify Flow funcionando, cada uno probado una vez."
estCostText: "Shopify Flow está incluido en la mayoría de los planes de Shopify [verify]"
---

::: why
Shopify Flow es una herramienta integrada que ejecuta reglas del tipo "cuando pase esto, comprueba esto, y entonces haz aquello" dentro de tu tienda. Detecta problemas mientras duermes y se ocupa de las pequeñas tareas que te quitan el día.
:::

## Antes de empezar

- **Shopify Flow instalado.** En tu panel abre **Apps**, busca "Flow" en la Shopify App Store e instálalo si no lo ves. Si tu plan no lo ofrece, sáltate esta lección por ahora.
- **Tu correo** para las alertas, que revises a diario.
- **Un pedido de prueba** que puedas crear (usa un producto de precio bajo y un código de descuento que lo deje gratis, o pide tu propio artículo).

## Cómo funciona Flow

- **Desencadenante (trigger):** pasa algo (se crea un pedido, cambia la cantidad en inventario).
- **Condición:** una comprobación (el nivel de riesgo es alto, el total supera $200).
- **Acción:** lo que hace Flow (añadir una etiqueta, enviarte un correo, ocultar un producto).

## Hazlo, paso a paso

::: step 1. Abre Flow y mira las plantillas
Abre la app Flow y haz clic en **Create workflow** (Crear flujo), o explora **Templates** (Plantillas). Lee los nombres de cinco plantillas. Elige empezar con un flujo en blanco para aprender las partes.

**Sabrás que funcionó cuando** veas el editor con un cuadro **Select a trigger** (Seleccionar un desencadenante).
:::

::: step 2. Crea "Retener pedidos de riesgo"

- Desencadenante: **Order created** (Pedido creado).
- Condición: el **risk level** (nivel de riesgo) del pedido es **Medium** (Medio) o **High** (Alto).
- Acción 1: **Add order tags** (Añadir etiquetas al pedido), con la etiqueta `check-risk`.
- Acción 2: **Send internal email** (Enviar correo interno) a ti mismo, con el número de pedido en el asunto.

Ponle al flujo el nombre "Retener pedidos de riesgo" y actívalo en **On**.

**Sabrás que funcionó cuando** el flujo aparezca como On en tu lista.
:::

::: step 3. Crea "Alerta de pedido grande"

- Desencadenante: **Order created**.
- Condición: **Total price** (Precio total) es mayor que tu máximo habitual (por ejemplo, tres veces tu pedido medio).
- Acción: **Send internal email** a ti mismo: "Revisa la dirección y el riesgo antes de pedir."

Ponle el nombre "Alerta de pedido grande" y actívalo en **On**.

**Sabrás que funcionó cuando** el segundo flujo esté en On.
:::

::: step 4. Crea "Agotado, ocúltalo"

- Desencadenante: **Product variant inventory quantity changed** (o el desencadenante de inventario más parecido).
- Condición: la cantidad es 0 o menos.
- Acción: **Add product tags** con `sold-out`, y **Hide the product** si tu lista ofrece esa acción.

Ponle nombre y actívalo en **On**. Si tu app de dropshipping ya oculta los productos agotados, sáltate la acción de ocultar y deja solo la etiqueta.

**Sabrás que funcionó cuando** el tercer flujo esté en On.
:::

::: step 5. Pruébalos
Haz un pedido de prueba y abre el **Run history** (Historial de ejecuciones) del flujo (busca un enlace **Runs** en el flujo). Comprueba que se ejecutó y qué hizo. Para el flujo de pedidos de riesgo, baja el umbral de la condición durante un momento (por ejemplo, nivel de riesgo Low o superior) para confirmar que etiqueta, y luego vuelve a dejarlo como estaba.

**Sabrás que funcionó cuando** aparezca una ejecución en el historial y el pedido tenga la etiqueta que fijaste.
:::

::: step 6. Conéctalo con tu app de pedidos
En tu app de dropshipping, busca un ajuste para retener pedidos con una cierta etiqueta e introduce `check-risk`. Si no lo tiene, añade un paso a tu rutina diaria: "Los pedidos con la etiqueta check-risk los reviso yo antes de pedir."

**Sabrás que funcionó cuando** un pedido etiquetado no se envíe al proveedor sin que tú intervengas.
:::

::: step 7. Escríbelo en tu rutina
Añade tres líneas a tu nota diaria: qué hace cada flujo y cómo desactivarlo.

**Sabrás que funcionó cuando** pudieras entregar la nota a un ayudante.
:::

## Si algo sale mal

- **Demasiadas alertas.** Sube el importe de "pedido grande" o cambia la condición de riesgo a solo High.
- **No llega ningún correo.** Revisa la carpeta de spam y la dirección en la acción.
- **Un flujo ocultó algo que no debía.** Ponlo primero en Off y luego corrige la condición.

::: checklist Flow

- Flow está instalado
- Tres flujos están en On
- Cada uno se ejecutó una vez en una prueba
- Están escritos en mi nota diaria
  :::

::: assignment note Mis automatizaciones
Enumera tus tres automatizaciones y un problema que detectaron en las dos primeras semanas.
:::
