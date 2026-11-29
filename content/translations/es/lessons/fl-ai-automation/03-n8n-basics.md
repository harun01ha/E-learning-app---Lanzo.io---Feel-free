---
slug: n8n-basics
title: "Lo básico de n8n: en la nube o en tu propio servidor, y cuándo conviene cada uno"
summary: Qué hace diferente a n8n, la elección entre n8n Cloud y alojarlo tú mismo, y un primer flujo de trabajo, para que puedas ofrecer automatizaciones más complejas y con más IA.
outcome: Has creado tu primer flujo de trabajo en n8n y puedes explicar a un cliente si le conviene la nube o su propio servidor.
estCostText: Prueba gratuita o edición Community autoalojada gratuita; los servidores cuestan aparte
---

::: why
n8n se ha vuelto un favorito para la automatización con IA porque maneja bien la lógica compleja y los pasos de IA, y puede funcionar en el servidor del propio cliente. En Fiverr, las búsquedas de "n8n AI automation" crecieron un 125% en seis meses hasta abril de 2026. Conocerlo te permite aceptar proyectos más grandes.
:::

## Qué hace diferente a n8n

- **Flujos de trabajo visuales** con muchas conexiones integradas, y la opción de añadir pasos de código cuando hace falta.
- **Funciones de IA potentes:** pasos de agente de IA y de modelo de chat que puedes conectar a las herramientas del negocio.
- **Dos formas de usarlo:** n8n Cloud (ellos lo alojan) o autoalojado (tú o el cliente lo ejecutáis en un servidor).

## Nube o autoalojado

| Pregunta                 | n8n Cloud                           | Autoalojado (edición Community gratuita)                          |
| ------------------------ | ----------------------------------- | ----------------------------------------------------------------- |
| Puesta en marcha         | Te registras y empiezas             | Necesitas un servidor y configuración técnica (Docker, etc.)      |
| Actualizaciones y copias | Las gestiona n8n                    | Es trabajo tuyo o del cliente                                     |
| Coste                    | Plan mensual                        | Coste del servidor; el software es gratis en la edición Community |
| Dónde están los datos    | En los servidores de n8n            | Donde esté el servidor (útil si hay normas estrictas de datos)    |
| Va bien para             | La mayoría de los clientes pequeños | Clientes técnicos, datos con reglas estrictas, mucho volumen      |

Nuestro consejo: **usa n8n Cloud para el trabajo con clientes hasta que te sientas seguro manejando servidores.** Un servidor autoalojado que nadie actualiza es un riesgo de seguridad.

## Tu primer flujo de trabajo en n8n

::: image fl-ai-automation-03-a.png
Un flujo de trabajo de n8n en el lienzo: cada caja es un paso y las líneas muestran el orden en que se ejecutan.
:::

1. Empieza una prueba gratuita de n8n Cloud.
2. Crea un flujo de trabajo con un disparador **Schedule** (programado) (cada mañana a las 8:00).
3. Añade un paso que lea filas de una hoja de Google de prueba (por ejemplo, tareas con fechas de vencimiento).
4. Añade un **filtro** que deje solo las filas que vencen hoy.
5. Añade un paso que te envíe un email o un mensaje de chat con la lista.
6. Ejecútalo a mano, revisa el resultado de cada paso y luego actívalo.

::: callout tip
n8n te muestra los datos que entran y salen de cada paso. Revísalos uno por uno cada vez que pruebes. Leer los datos en cada paso es la habilidad más importante para depurar automatizaciones.
:::

## Hazlo, paso a paso

::: step 1. Elige entre nube y autoalojado

1. Compara la tabla: n8n Cloud se encarga de las actualizaciones y las copias de seguridad; el autoalojado mantiene los datos donde está el servidor, pero exige mantenimiento.
2. Para el trabajo con clientes, usa n8n Cloud hasta que te sientas seguro manejando servidores.
3. Escribe cuál encaja con un cliente con reglas estrictas de datos y cuál con un negocio pequeño.

**Sabrás que funcionó cuando** puedas explicar a un cliente la diferencia entre nube y autoalojado.
:::

::: step 2. Crea un flujo de trabajo

1. Regístrate en n8n Cloud (prueba) y crea un flujo de trabajo nuevo.
2. Añade un disparador (por ejemplo un formulario o un webhook) y un nodo de Google Sheets para añadir una fila.
3. Conecta las cuentas con las credenciales de n8n, sin pegar contraseñas dentro de los nodos.

**Sabrás que funcionó cuando** exista un flujo de trabajo con un disparador y una acción.
:::

::: step 3. Haz una prueba

1. Haz clic en Test workflow (probar flujo) y envía datos de prueba.
2. Comprueba que cada nodo sale en verde y mira el resultado.
3. Arregla cualquier nodo en rojo leyendo su error.

**Sabrás que funcionó cuando** la prueba termine con todos los nodos en verde.
:::

::: step 4. Actívalo y guárdalo

1. Pon el flujo de trabajo en Active (activo).
2. Ponle un nombre claro, por ejemplo "Consultas mayoristas v1".
3. Exporta una copia del archivo del flujo como copia de seguridad.

**Sabrás que funcionó cuando** el flujo de trabajo esté activo y con copia de seguridad.
:::

## Si algo sale mal

- **Error en un nodo rojo:** lee el mensaje de error; casi todos son campos que faltan o permisos.
- **Fallan las credenciales:** vuelve a conectar la cuenta en Credentials (credenciales).
- **Termina la prueba:** mira los precios de los planes o pasa tus prácticas a un servidor autoalojado en tu propio ordenador.
- **Servidor autoalojado sin actualizar:** es un riesgo de seguridad; usa la nube para los clientes.

::: checklist Antes de continuar

- He creado y ejecutado un primer flujo de trabajo en n8n
- Puedo explicar a un cliente la diferencia entre nube y autoalojado
- Sé que autoalojar significa que alguien tiene que encargarse de las actualizaciones y las copias de seguridad
  :::

::: assignment note Explícalo de forma simple
Escribe tres frases que le dirías a un cliente sin conocimientos técnicos para explicarle por qué recomiendas n8n Cloud (o el autoalojado) para su proyecto.
:::
