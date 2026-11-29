---
slug: mk-tracking-attribution
title: "Seguimiento y atribución en los que puedas confiar"
summary: "Entiende por qué las plataformas informan cifras distintas y juzga tu marketing con una única fuente de verdad y resultados combinados."
outcome: "Tienes una hoja semanal que compara las ventas que informan las plataformas con las ventas reales, y sigues el coste combinado por pedido."
estCostText: "Gratis con una hoja de cálculo; las apps de seguimiento son opcionales"
---

::: why
Suma las ventas que informan Meta, TikTok y Google y muchas veces saldrá más de lo que tu tienda realmente vendió. Cada plataforma cuenta las ventas en las que ayudó, con sus propias reglas. Si te fías de cada panel por separado, gastarás de más. Una comprobación semanal sencilla contra tus ventas reales te mantiene honesto.
:::

## Por qué las cifras no coinciden

- **Ventanas de atribución:** una plataforma puede contar una venta hasta varios días después de un clic o de una visualización.
- **Doble recuento:** un comprador que vio un TikTok e hizo clic en un anuncio de Google se lo atribuyen las dos.
- **Datos que faltan:** los ajustes de privacidad y el consentimiento ocultan algunas ventas a los píxeles.

## Configura bien el seguimiento

- Píxel **y** eventos del servidor (Meta Conversions API, TikTok Events API, conversiones mejoradas de Google) donde tu tienda lo permita.
- **Etiquetas UTM** en cada enlace que controles (enlaces de la biografía, correos, enlaces de creadores) para que las analíticas de tu tienda muestren el origen.
- **Encuesta posterior a la compra:** una pregunta después del pago, "¿Dónde nos conociste por primera vez?". Barata y sorprendentemente útil.
- **Vendedores de Amazon:** usa enlaces de Amazon Attribution para el tráfico externo.

## Tu fuente de verdad

Los **pedidos e ingresos reales** de tu tienda o marketplace son la verdad. Las plataformas son opiniones.

## La hoja semanal combinada

| Semana | Pedidos reales | Ingresos reales | Gasto total en anuncios | Coste combinado por pedido | MER (ingresos ÷ gasto en anuncios) | Meta dice | TikTok dice | Google dice |
| ------ | -------------- | --------------- | ----------------------- | -------------------------- | ---------------------------------- | --------- | ----------- | ----------- |

- **Coste combinado por pedido** = todo el gasto en anuncios ÷ todos los pedidos reales.
- **MER** (ratio de eficiencia de marketing) = todos los ingresos ÷ todo el gasto en anuncios.
- Compara el MER con tu MER de equilibrio de la hoja de beneficios. Eso te dice si el marketing en conjunto gana dinero.

## Antes de empezar

- **El panel de administración de tu tienda** y tus cuentas de anuncios abiertos.
- **Una hoja de cálculo** llamada "Combinado semanal".
- **Los pedidos reales y el gasto en anuncios de la semana pasada.**

## Hazlo paso a paso

::: step 1. Comprueba los eventos del servidor
En Shopify abre **Settings** (Configuración), **Apps and sales channels** (Apps y canales de venta), luego tu canal de Facebook e Instagram, y comprueba que el uso compartido de datos esté en **Maximum** (Máximo) (esto usa la Conversions API). Para TikTok abre el canal de TikTok y comprueba Events API. Para Google comprueba las conversiones mejoradas en Google Ads, en **Goals** (Objetivos).

**Sabrás que funcionó cuando** la vista de eventos de cada plataforma muestre eventos del servidor junto a los eventos del navegador.
:::

::: step 2. Añade etiquetas UTM
Crea enlaces con utm_source, utm_medium y utm_campaign, por ejemplo `?utm_source=tiktok&utm_medium=bio&utm_campaign=nov`. Úsalos en los enlaces de la biografía, en los correos y en los enlaces de creadores. Hay creadores de enlaces gratuitos, como Campaign URL Builder de Google, que lo hacen.

**Sabrás que funcionó cuando** un clic de prueba aparezca en las analíticas de tu tienda con el nombre del origen.
:::

::: step 3. Añade una encuesta posterior a la compra
En Shopify añade una app de encuestas o usa la opción de encuesta integrada en el pago. Haz una sola pregunta: "¿Dónde nos conociste por primera vez?" con las opciones TikTok, Instagram, YouTube, Google, Amigo, Otro.

**Sabrás que funcionó cuando** un pedido de prueba muestre la encuesta después del pago.
:::

::: step 4. Crea la hoja semanal combinada
Crea las columnas de la tabla. En Coste combinado por pedido escribe `=D2/B2` (gasto en anuncios dividido entre pedidos reales) y en MER escribe `=C2/D2`. Si tu hoja usa coma para los decimales, escribe `;` en lugar de `,` entre las partes de una fórmula. Con 40 pedidos, 2400 de ingresos y 800 de gasto muestran 20 y 3.

**Sabrás que funcionó cuando** el ejemplo dé un coste combinado por pedido de 20 y un MER de 3.
:::

::: step 5. Compara con el equilibrio
Añade en una celda tu MER de equilibrio de la hoja de beneficios, y una fórmula `=IF(F2>=G2,"Rentable","Pierde")`.

**Sabrás que funcionó cuando** la hoja te diga cada semana si el marketing en conjunto gana dinero.
:::

## Si algo sale mal

- **Las plataformas suman más que las ventas reales:** es normal. Confía en la tienda.
- **Las respuestas de la encuesta dicen "Otro" a menudo:** añade las opciones que la gente escribe.
- **No hay eventos del servidor:** vuelve a conectar el canal y revisa los ajustes del aviso de consentimiento.

::: callout mistake
Apagar una plataforma de anuncios porque su propio panel se ve mal, y que tus ventas totales bajen la semana siguiente. Cambia un canal cada vez y observa las cifras combinadas.
:::

::: checklist Seguimiento

- Eventos del servidor activados
- Etiquetas UTM en mis enlaces
- Encuesta posterior a la compra activa
- Hoja semanal combinada iniciada
  :::

::: assignment note Mis cifras combinadas
Escribe los pedidos reales de la semana pasada, el gasto total en anuncios, el coste combinado por pedido y el MER.
:::
