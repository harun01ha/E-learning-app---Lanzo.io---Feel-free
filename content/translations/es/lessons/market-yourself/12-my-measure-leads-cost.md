---
slug: my-measure-leads-cost
title: Mide tus clientes potenciales y el coste por cliente
summary: "Registra de dónde viene cada cliente potencial y lo que cuesta conseguir a cada cliente, para invertir en los canales que funcionan."
outcome: "Tienes una hoja de seguimiento con origen, coste y resultado, y conoces tu coste por cliente en cada canal."
estCostText: Gratis
---

::: why
Sin seguimiento, seguirás haciendo lo que te hace sentir ocupado, no lo que trae clientes. Una hoja sencilla te muestra, por ejemplo, que LinkedIn te trae la mitad de tus clientes gratis mientras que los anuncios te traen unos pocos a un coste alto.
:::

## Antes de empezar

- **Tu formulario de reservas y tus enlaces.**
- **Una hoja de cálculo** llamada "Seguimiento de contactos".
- **Los contactos del mes pasado, si los hay.**

## La hoja de seguimiento

| Fecha | Contacto | Origen        | Coste | ¿Llamada? | ¿Ganado? | Valor |
| ----- | -------- | ------------- | ----- | --------- | -------- | ----- |
|       |          | LinkedIn      | 0     |           |          |       |
|       |          | Google ads    |       |           |          |       |
|       |          | Recomendación | 0     |           |          |       |

## Los números

- **Coste por cliente potencial** = gasto del canal ÷ clientes potenciales.
- **Coste por cliente** = gasto del canal ÷ clientes conseguidos.
- **Valor por cliente** = primer proyecto medio + probable trabajo repetido.

Los canales orgánicos cuestan tiempo, no dinero. Anota también las horas.

## Hazlo paso a paso

::: step 1. Añade la pregunta de origen

1. En tu formulario de reservas o de contacto añade una pregunta obligatoria: "¿Cómo me encontraste?" con las opciones: TikTok, Instagram, LinkedIn, Google, Boletín, Recomendación, Anuncios, Otro.
2. Haz la misma pregunta al empezar cada llamada si el formulario no la recogió.

**Sabrás que funcionó cuando** cada cliente potencial nuevo tenga un origen.
:::

::: step 2. Usa enlaces etiquetados

1. Crea un enlace distinto para cada canal, por ejemplo tusitio.com/reservar?utm_source=tiktok.
2. Pon cada enlace etiquetado solo en la biografía o publicación de su canal.

**Sabrás que funcionó cuando** cada canal use su propio enlace.
:::

::: step 3. Construye la hoja de seguimiento

1. En Google Sheets crea las columnas: Fecha, Nombre, Origen, Estado (contacto, llamada, cliente, perdido), Valor, Horas dedicadas a marketing, Dinero gastado.
2. Añade los contactos de los últimos 30 días desde tu bandeja de entrada.

**Sabrás que funcionó cuando** la hoja tenga al menos el último mes de contactos.
:::

::: step 4. Calcula los números

1. Coste por cliente potencial = dinero gastado en un canal / clientes potenciales de ese canal. Ejemplo: $90 en anuncios / 6 clientes potenciales = $15.
2. Coste por cliente = dinero gastado / clientes conseguidos. Ejemplo: $90 / 1 cliente = $90; ese cliente pagó $600.
3. Usa =SUMIF(C:C,"TikTok",G:G)/COUNTIF(C:C,"TikTok") para el coste por cliente potencial de cada canal. Si tu hoja usa la coma para los decimales, escribe `;` en lugar de `,` entre las partes.

**Sabrás que funcionó cuando** conozcas el coste por cliente potencial y por cliente de cada canal.
:::

::: step 5. Revisa cada mes

1. El día 1 de cada mes, ordena por coste por cliente. Dedica más tiempo al canal más barato y deja el peor.
2. Escribe una frase con tu decisión en la parte de arriba de la hoja.

**Sabrás que funcionó cuando** haya una línea con la decisión del mes en la hoja.
:::

## Si algo sale mal

- **La mayoría de los contactos dicen "Otro":** añade a la lista los canales que la gente nombra de verdad.
- **Los canales orgánicos parecen gratis:** suma tu tiempo a tu tarifa por hora como coste.
- **Un cliente grande lo distorsiona todo:** mira tres meses, no uno.
- **La fórmula muestra #DIV/0!:** ese canal tuvo cero clientes potenciales; envuélvela en IFERROR.

::: checklist Seguimiento

- Pregunta de origen añadida
- Enlaces etiquetados en uso
- Hoja de seguimiento iniciada
- Revisión mensual fijada
  :::

::: assignment note Mis canales
Escribe el coste por cliente de cada canal del mes pasado.
:::
