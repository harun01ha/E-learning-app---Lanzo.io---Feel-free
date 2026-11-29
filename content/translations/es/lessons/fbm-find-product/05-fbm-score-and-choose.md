---
slug: fbm-score-and-choose
title: "Puntúa tus ideas y elige un producto (y por qué no empezamos revendiendo)"
summary: Pasa tu lista corta por una hoja de puntuación y por las dos pestañas de beneficios, entiende por qué revender otras marcas es un mal primer paso y elige el producto que mejor puntúe.
outcome: Has elegido un producto que obtuvo la mejor puntuación, cumple las pautas de beneficio con FBM y superó todas las comprobaciones.
estCostText: Gratis
---

::: why
Después de tanta investigación, es tentador elegir la idea que más te gusta. Una puntuación sencilla mantiene la elección honesta, y la hoja de beneficios tiene la última palabra.
:::

## ¿Por qué no revender otras marcas?

Algunos vendedores compran productos de marca al por mayor (wholesale) o en tiendas (arbitrage) y los revenden en Amazon. Parece más fácil porque el producto y el anuncio ya existen. Para un primer negocio no empezamos por ahí:

- **Aprobación de marca:** muchas marcas necesitan aprobación, y necesitas facturas de proveedores autorizados para venderlas.
- **Quejas de autenticidad:** una marca puede denunciarte, y con papeles débiles tu cuenta está en riesgo.
- **Guerras de precios:** compartes un anuncio con todos los demás revendedores, y la oferta más barata suele ganar.
- **Nada que construir:** no eres dueño/a de la marca, del anuncio ni de las opiniones.

Tu propia marca tarda más en arrancar, pero todo lo que construyes es tuyo. Eso es lo que enseña esta ruta.

## La hoja de puntuación

Puntúa de 1 (flojo) a 5 (fuerte) cada idea que haya superado todas las comprobaciones:

| Factor                           | Peso | Cómo es un 5                                                 |
| -------------------------------- | :--: | ------------------------------------------------------------ |
| Beneficio con FBM (margen)       |  3   | 30 % o más después de la publicidad                          |
| Diferencia de envío frente a FBA |  2   | FBM cuesta claramente menos que la tarifa de FBA             |
| Demanda                          |  2   | Ventas constantes en varios productos de la primera página   |
| Espacio para competir            |  2   | Varios productos top con pocas opiniones                     |
| FBM aceptado en el nicho         |  1   | Varias ofertas enviadas por el vendedor en la primera página |
| Un problema que puedes arreglar  |  1   | Una queja clara y repetida                                   |
| Fácil de empaquetar y enviar     |  1   | Una caja, resistente, sin manejo especial                    |

**Total = puntuación × peso, sumado.** Estos pesos son pautas de este curso.

## Elige

1. Ordena tus ideas por puntuación total.
2. Comprueba la mejor idea con las pautas de beneficio: **20 % de margen después de la publicidad** y **100 % de ROI** con FBM.
3. Si las cumple, ese es tu producto. Si no, prueba con la siguiente.
4. Si ninguna las cumple, vuelve a reunir ideas. Es normal, y sale más barato que elegir un producto flojo.

## Hazlo paso a paso

::: step 1. Crea la pestaña de puntuación
Añade una pestaña llamada "Puntuación". En A1 y B1 escribe: Factor, Peso. En A2 a A8 escribe los siete factores y en B2 a B8 los pesos: 3, 2, 2, 2, 1, 1, 1. En C1, D1 y E1 escribe los nombres de tus tres mejores ideas.

**Sabrás que funcionó cuando** estén los siete factores, sus pesos y tres nombres de ideas.
:::

::: step 2. Puntúa cada idea de 1 a 5
Para cada idea y cada factor escribe una puntuación de 1 a 5 en C2:E8, usando la columna "Cómo es un 5". Usa tus números de lecciones anteriores para el beneficio, la diferencia de envío, la demanda y la competencia.

**Sabrás que funcionó cuando** cada celda de C2 a E8 tenga un número entre 1 y 5.
:::

::: step 3. Suma los totales
En A9 escribe "Total". En C9 escribe `=SUMPRODUCT($B$2:$B$8,C2:C8)` y cópiala hacia la derecha a D9 y E9. Si tu hoja usa coma para los decimales, escribe `;` en lugar de `,` entre las partes de una fórmula. La puntuación máxima de un producto es 60.

**Sabrás que funcionó cuando** una idea de prueba con puntuaciones 4, 3, 4, 3, 3, 2, 5 dé un total de 42.
:::

::: step 4. Prueba a la ganadora con las reglas de beneficio
Abre tu pestaña FBM con la ganadora. En una celda escribe `=IF(AND(L2>=0.2,M2>=1),"Cumple","No cumple")`, usando tus celdas de margen y de ROI.

**Sabrás que funcionó cuando** la celda muestre Cumple o No cumple para la mejor idea.
:::

::: step 5. Elige y anótalo
Si la mejor idea cumple, escribe "Producto elegido" con su puntuación total, margen, ROI y diferencia de envío. Si no cumple, prueba con la siguiente idea o vuelve a reunir ideas.

**Sabrás que funcionó cuando** haya un único producto elegido escrito con sus cuatro números, o una nota de que vuelves a buscar más ideas.
:::

## Si algo sale mal

- **Dos ideas empatan.** Elige la que tenga mejor puntuación de margen.
- **Sigues queriendo cambiar las puntuaciones.** Escribe por qué te gusta tu favorita, luego deja las puntuaciones como están y confía en la hoja.
- **Ninguna idea cumple.** Es normal. Vuelve a la lección de ideas. Sale más barato que empezar con un producto flojo.

::: callout tip
Si tu mejor idea gana más con FBA que con FBM, es útil saberlo. Aun así puedes venderla, con nuestra ruta de Amazon FBA o más adelante como híbrido (la fase "Prime, FBA y tu segundo producto").
:::

::: callout mistake
No cambies las puntuaciones hasta que gane tu favorita. Si notas que quieres hacerlo, escribe por qué te gusta y luego confía en la hoja.
:::

::: check ¿Por qué esta ruta no empieza revendiendo otras marcas?

- [ ] Es ilegal :: Es legal con los papeles adecuados.
- [x] Aprobación de marca, quejas de autenticidad, guerras de precios y nada propio que construir :: Correcto. Tu propia marca tarda más, pero es tuya.
      :::

::: check Ninguna de tus ideas llega al 20 % de margen después de la publicidad y al 100 % de ROI. ¿Y ahora qué?

- [ ] Elegir la mejor de todos modos :: Un producto flojo cuesta más que seguir investigando.
- [x] Volver a reunir ideas :: Correcto. Es normal, y sale más barato que elegir un producto flojo.
      :::

::: checklist Mi elección

- Sé por qué esta ruta no empieza revendiendo
- Puntué todas las ideas que superaron las comprobaciones
- Mi mejor idea cumple el 20 % de margen y el 100 % de ROI con FBM
- Escribí mi producto elegido y sus números clave
  :::

::: assignment note Mi producto
Escribe tu producto elegido, su puntuación total, su margen y ROI con FBM, su diferencia de envío frente a FBA y la queja que vas a resolver.
:::
