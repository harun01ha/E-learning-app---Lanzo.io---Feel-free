---
slug: ds-retention-numbers
title: Números de retención que seguir
summary: Añade cinco números de retención a tu panel, para ver si los clientes vuelven y si tus correos ganan dinero.
outcome: Tu panel muestra la tasa de recompra, los ingresos de clientes que vuelven, la parte de ingresos del correo, la tasa de bajas y el valor a 90 días.
estCostText: Gratis
---

::: why
La mayoría de las tiendas de dropshipping solo miden las ventas nuevas de los anuncios. Eso oculta si el negocio está construyendo algo duradero. Unos pocos números de retención muestran si tu tienda convierte compradores en fans, y se vuelven más importantes cuando suben los costes de anuncios.
:::

## Antes de empezar

- **Tu hoja de panel** o de seguimiento. Añade una pestaña llamada "Retención".
- **El panel de Shopify**, con las zonas de clientes y analíticas.
- **Los informes de tu herramienta de correo.**
- **Tu valor de cliente a 90 días** de la lección de valor de vida del cliente.
- **Unos 45 minutos**, y luego 15 minutos al mes.

## Los cinco números

| Número                                    | Cómo se calcula                                     | Dónde                                |
| ----------------------------------------- | --------------------------------------------------- | ------------------------------------ |
| **Tasa de recompra (90 días)**            | Clientes con 2 o más pedidos ÷ todos los clientes   | Informes de clientes de Shopify      |
| **% de ingresos de clientes que vuelven** | Ingresos de clientes que vuelven ÷ ingresos totales | Analíticas de Shopify                |
| **% de ingresos del correo**              | Ingresos de flujos y campañas de correo ÷ total     | Informes de la herramienta de correo |
| **Tasa de bajas**                         | Bajas ÷ correos entregados                          | Herramienta de correo                |
| **Valor de cliente a 90 días**            | De la lección de valor de vida del cliente          | Tu hoja                              |

## Hazlo paso a paso

::: step 1. Crea la pestaña Retención
En la fila 1 escribe: Mes, Clientes, Clientes que repiten, Ingresos totales, Ingresos de recompra, Ingresos del correo, Correos entregados, Bajas, Valor a 90 días. Añade fórmulas en la fila 2: tasa de recompra `=IF(B2=0,"",C2/B2)`, % de recompra `=IF(D2=0,"",E2/D2)`, % del correo `=IF(D2=0,"",F2/D2)`, tasa de bajas `=IF(G2=0,"",H2/G2)`. Si tu hoja usa coma para los decimales, escribe `;` en lugar de `,` entre las partes de las fórmulas. Dales formato de porcentaje.

**Sabrás que funcionó cuando** al escribir B2=200, C2=24, D2=9000, E2=2000, F2=1100, G2=5000, H2=15 salga 12 %, 22.2 %, 12.2 % y 0.3 %.
:::

::: step 2. Rellena el mes pasado
Clientes y clientes que repiten: Shopify, **Customers** (Clientes), con el filtro de fechas. Ingresos de nuevos y de los que vuelven: analíticas de Shopify, informes sobre clientes nuevos y recurrentes (el nombre varía). Ingresos del correo y bajas: los informes de tu herramienta de correo.

**Sabrás que funcionó cuando** cada columna tenga un número y se vean los cuatro porcentajes.
:::

::: step 3. Léelos juntos
Escribe una frase por cada patrón: ingresos del correo que suben y pocas bajas significa que tus correos ayudan; muchas bajas significa demasiados correos o segmentos equivocados; ingresos de recompra planos mientras crecen las ventas nuevas significa que dependes de los anuncios.

**Sabrás que funcionó cuando** hayas escrito una frase sobre este mes.
:::

::: step 4. Elige un número que mejorar
Elige el número que se enlaza con una tarea: una tasa de recompra baja significa flujos de posventa y de recuperación; muchas bajas significa enviar menos o mejores segmentos. Escribe el objetivo del mes que viene en una nota debajo de la tabla.

**Sabrás que funcionó cuando** estén escritos un número y un objetivo.
:::

::: step 5. Añádelo a tu revisión mensual
Añade "Rellenar la pestaña Retención" al evento de tu revisión mensual, 15 minutos.

**Sabrás que funcionó cuando** la descripción del evento lo incluya.
:::

## Si algo sale mal

- **El informe de analíticas no está en tu plan.** Cuéntalo a mano desde la exportación de pedidos.
- **Tus números oscilan mucho.** Puede que tengas muy pocos pedidos. Júzgalo a lo largo de 3 meses.
- **Los ingresos del correo son cero.** Comprueba que la herramienta esté conectada a Shopify y que los flujos estén activos.

::: checklist Retención

- Pestaña Retención con fórmulas que funcionan
- El mes pasado rellenado
- Un número elegido con un objetivo
- Añadido a mi revisión mensual
  :::

::: assignment note Mis números de retención
Escribe los cinco números de este mes y el que vas a mejorar.
:::
