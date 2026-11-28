---
slug: reading-the-numbers
title: "Leer los números"
summary: "Compara tu coste real por compra con tu punto de equilibrio, descubre dónde abandona la gente y entiende qué significa cada patrón."
outcome: "Has comparado el coste por compra de tu prueba con tu punto de equilibrio y has encontrado el paso más débil de tu embudo."
estCostText: "Gratis"
---

::: why
Después de unos días ya tienes números reales. La pregunta no es "¿son buenos los números?" sino "¿**dónde** está el problema y se puede arreglar?". Leer los pasos en orden convierte un informe confuso en una respuesta clara.
:::

## Antes de empezar

- **Tu Registro de la prueba** con al menos **tres días** de datos.
- **Tu punto de equilibrio y tu objetivo** de la pestaña Plan de prueba.
- **Ads Manager** (o la herramienta de anuncios de tu plataforma) con las columnas de la prueba.
- **20 minutos.**

## Paso 1: la pregunta del dinero

De la fila de total de tu registro:

**Coste real por compra = gasto total en anuncios ÷ pedidos de Shopify de la prueba**

Compáralo con tu punto de equilibrio (PE) y tu objetivo de la lección "Tu coste de equilibrio por compra".

| Resultado                              | Significado                                                 |
| -------------------------------------- | ----------------------------------------------------------- |
| En tu **objetivo** o por debajo        | La prueba funciona con este presupuesto. Señal fuerte       |
| Entre el objetivo y el **PE**          | Cerca. Pequeñas mejoras podrían hacerla rentable            |
| Por encima del PE, pero hasta 1,5 × PE | Todavía no es rentable. Busca el paso débil más abajo       |
| Más de 1,5 × PE, o sin ventas          | No funciona. El paso débil te dice si debes cambiar o parar |

## Paso 2: encuentra el paso débil

Lee el embudo de arriba abajo. Estos son **rangos de referencia aproximados** que usa este curso para pruebas pequeñas de productos baratos, no valores oficiales de las plataformas; tus resultados serán distintos.

| Paso                            | Calcula                                              | Referencia aproximada para este curso            | Si es débil, mira…                                                                                       |
| ------------------------------- | ---------------------------------------------------- | ------------------------------------------------ | -------------------------------------------------------------------------------------------------------- |
| La gente se detiene y hace clic | CTR del enlace                                       | Alrededor del 1 % o más                          | El vídeo, sobre todo los primeros 2 segundos (mira "Ganchos y guiones cortos que venden con honestidad") |
| La página carga                 | Visitas a la página de destino ÷ clics en el enlace  | La mayoría de los clics se convierten en visitas | La velocidad de la página, las apps pesadas, las imágenes grandes                                        |
| Los visitantes lo quieren       | Añadidos al carrito ÷ visitas a la página de destino | Unos pocos por ciento o más                      | El precio, las fotos, el texto de la página de producto, el plazo de entrega                             |
| Los compradores terminan        | Compras ÷ añadidos al carrito                        | Más o menos un tercio o más                      | La sorpresa del coste de envío, la confianza, las opciones de pago, los errores al pagar                 |

## Patrones comunes

- **CTR bajo, todo lo demás bien:** tu vídeo no detiene a la gente. Nuevos ganchos, el mismo producto.
- **Buen CTR, pocos añadidos al carrito:** la gente siente curiosidad, pero la página no la convence. Compara el precio, las fotos y el plazo de entrega con los de la competencia.
- **Muchos añadidos al carrito, pocas compras:** algo en el pago los frena. Prueba el pago en tu móvil; revisa la línea de envío y el total.
- **Todo débil:** puede que el producto o la oferta no encajen con este público. Es un resultado válido.

::: callout warning
Los números pequeños son ruidosos. Con 2 compras, una más o una menos cambia mucho tu coste por compra. Basa tus decisiones en **toda la prueba** y trata los primeros números como pistas.
:::

::: callout tip
En Shopify, **Analytics → Reports** (Analíticas → Informes) tiene un informe de sesiones y conversión que muestra el mismo embudo desde el lado de tu tienda (sesiones, añadido al carrito, llegó al pago, compró). Compáralo con tu herramienta de anuncios.
:::

## Hazlo en tu hoja

::: step 1. Añade una pestaña "Lectura"

1. Añade una pestaña llamada **Lectura** a tu hoja de beneficios.
2. En la columna A escribe: Gasto total, Pedidos de Shopify, Coste real por compra, Punto de equilibrio, Objetivo, CTR del enlace, Tasa de visitas a la página, Tasa de añadido al carrito, Pagos completados.
3. En B1 y B2 escribe `='Registro de la prueba'!B2` y `='Registro de la prueba'!F2`. En B3 escribe `=IF(B2=0,"sin ventas",B1/B2)`. Si tu hoja usa coma para los decimales, escribe `;` en lugar de `,` entre las partes. En B4 y B5 copia tu PE y tu objetivo.

**Sabrás que funcionó cuando** B3 muestre el mismo coste por compra que la fila de total de tu registro.
:::

::: step 2. Rellena el embudo
Desde tu herramienta de anuncios, para los últimos tres días o para toda la prueba, copia: impresiones, clics en el enlace, visitas a la página de destino, añadidos al carrito, inicios de pago y compras. Después calcula: CTR = clics ÷ impresiones, tasa de visitas a la página = visitas a la página de destino ÷ clics, tasa de añadido al carrito = añadidos ÷ visitas a la página, pagos completados = compras ÷ añadidos.

**Sabrás que funcionó cuando** las cuatro tasas estén en B6 a B9 y puedas comparar cada una con la tabla de referencia de arriba.
:::

::: step 3. Pon nombre al paso débil
Busca la tasa más baja comparada con la referencia. Escribe una frase: "Mi paso más débil es … porque … es … y debería estar en torno a …". Después elige el patrón que corresponda de la lista de arriba.

**Sabrás que funcionó cuando** puedas decir en una frase qué arreglar y dónde.
:::

## Si algo sale mal

- **Tienes menos de 100 clics.** Las tasas son ruido. Sigue hasta llegar a tus reglas de parada antes de decidir.
- **Las compras de la herramienta de anuncios y las de Shopify son muy distintas.** Usa los pedidos de Shopify para el dinero y los conteos de la herramienta de anuncios solo para comparar anuncios. Comprueba que el seguimiento sigue funcionando.
- **Todos los pasos parecen débiles.** Es un resultado válido. Ve a la lección de la decisión.

::: assignment note Tus números leídos
Después de al menos 3 días, escribe: gasto total, pedidos de Shopify, coste real por compra, tu PE y tu objetivo, en qué fila de la tabla del dinero estás y el paso más débil de tu embudo con el número que lo demuestra.
:::
