---
slug: tiktok-ads-account-and-pixel
title: "TikTok: cuenta de anuncios y píxel"
summary: "Configura TikTok Ads Manager, conecta tu tienda con la app de TikTok para Shopify y comprueba que las compras se registran."
outcome: "Tu cuenta de anuncios de TikTok está configurada, el píxel está conectado a través de Shopify y Test Events muestra eventos de visualización, añadido al carrito y pago."
estCostText: "Gratis (solo pagas por los anuncios)"
---

::: why
Igual que Meta, TikTok solo puede encontrar compradores si sabe quién compró. Su píxel y su conexión con el servidor informan de lo que hacen los visitantes en tu tienda. Si el seguimiento no funciona, TikTok optimiza para la gente equivocada y tu coste por compra es una suposición.
:::

## Antes de empezar

- **Tu cuenta de marca de TikTok** de la fase orgánica y tu correo de marca.
- **Una tarjeta de pago** y la moneda de tu tienda. No se cobra nada hasta que los anuncios se publican.
- **Las políticas de tu tienda y un pago que funcione.** TikTok revisa la página de destino.
- **Un ordenador**, y tu móvil con la app de TikTok para la prueba de eventos.
- **Unos 40 minutos.** La aprobación de la cuenta suele tardar menos de un día.

## Configúralo

::: step 1. Crea una cuenta de TikTok For Business [screenshot 7-7-a.png]
Ve a TikTok Ads Manager y regístrate con tu correo de empresa. Elige tu **país de venta**, la **moneda** (la misma que tu tienda) y la **zona horaria**. Son difíciles de cambiar después.

**Sabrás que funcionó cuando** puedas iniciar sesión en TikTok Ads Manager con tu correo de marca.
:::

::: step 2. Business Center y tu cuenta de TikTok
Crea un **Business Center** (el contenedor de TikTok para cuentas de anuncios, píxeles y personas) y vincula la cuenta de TikTok de tu marca de la lección "TikTok orgánico: configura y publica gratis". Vincularla te permite usar tus publicaciones orgánicas como anuncios (mira "TikTok: impulsa tu mejor vídeo orgánico").

**Sabrás que funcionó cuando** tu cuenta de TikTok y tu cuenta de anuncios aparezcan en el mismo Business Center.
:::

::: step 3. Pago y seguridad
Añade un método de pago. Activa la verificación en dos pasos.

**Sabrás que funcionó cuando** el método de pago y los ajustes de seguridad estén guardados, y ninguna tarjeta personal se comparta con nadie.
:::

::: step 4. Instala la app de TikTok en Shopify [screenshot 7-7-b.png]
En Shopify, añade la app **TikTok** (la app oficial de TikTok) y conecta tu cuenta de TikTok For Business y tu cuenta de anuncios. Instala el píxel de TikTok con un clic. También puedes empezar desde el lado de TikTok: **Events Manager → Connect data source → Web → Partner integration → Shopify** (Administrador de eventos → Conectar fuente de datos → Web → Integración con socios → Shopify).

**Sabrás que funcionó cuando** la app de TikTok aparezca como conectada en Shopify, con un solo píxel.
:::

::: step 5. Activa los ajustes de datos recomendados
TikTok recomienda activar **Automatic Advanced Matching** (Coincidencia avanzada automática) y las **first-party cookies** (cookies propias) para el píxel, para que se puedan relacionar más compras. Menciona a TikTok en tu política de privacidad (mira "Páginas de políticas").

**Sabrás que funcionó cuando** los ajustes de datos aparezcan activados y tu política de privacidad mencione que compartes datos con TikTok.
:::

## Comprueba que el seguimiento funciona

::: step 6. Eventos de prueba
En **Events Manager**, abre tu píxel y usa **Test Events** (Eventos de prueba). Abre tu tienda, mira el producto, añade al carrito, ve al pago y completa un pedido de prueba. También puedes instalar la extensión **Pixel Helper** de TikTok en Chrome para ver los eventos mientras se activan, y mirar la pestaña **Diagnostics** (Diagnósticos) por si hay problemas.

**Sabrás que funcionó cuando** los eventos de la tabla de abajo aparezcan en la pestaña Test events de tu píxel, incluido Purchase.
:::

TikTok recomienda como mínimo estos tres eventos a los anunciantes de comercio electrónico nuevos:

| Evento           | Cuándo se activa                  |
| ---------------- | --------------------------------- |
| View Content     | Carga la página de producto       |
| Add to Cart      | Se hace clic en añadir al carrito |
| Complete Payment | Se completa el pedido             |

::: callout warning
Usa **una sola** conexión: la app oficial. Añadir el píxel otra vez a mano o con una segunda app cuenta las compras dos veces.
:::

::: callout mistake
No te saltes la prueba porque "la app ya lo hizo". Las apps fallan sin avisar. Cinco minutos de pruebas protegen todo tu presupuesto de prueba.
:::

## Si algo sale mal

- **Los eventos aparecen en cero.** Activa tú mismo la acción en tu tienda desde el móvil y deja hasta unos 10 minutos para que se actualice el recuento. Un evento totalmente nuevo puede tardar hasta un par de horas antes de poder usarse en una campaña.
- **No hay ningún evento.** Comprueba que solo la app oficial de TikTok para Shopify instaló el píxel, y desactiva los bloqueadores de anuncios mientras pruebas.
- **La cuenta está esperando aprobación.** La mayoría de las revisiones terminan en un día. Termina otras lecciones y vuelve.
- **Rechazan la cuenta de anuncios.** Lee el motivo, arregla la tienda (políticas, datos de contacto, pago que funcione) y pide una revisión una sola vez.

::: checklist Antes de terminar

- Cuenta de Ads Manager creada con mi correo de marca
- Método de pago y seguridad configurados
- App de TikTok para Shopify conectada, un solo píxel
- Ajustes de datos activados y mi política de privacidad lo menciona
- Los cinco eventos, incluido Purchase, vistos en Test events
  :::

::: assignment note Seguimiento comprobado
Escribe: país, moneda y zona horaria de la cuenta de anuncios, si tu cuenta de TikTok está vinculada y cuáles de los tres eventos viste en Test Events. No sigas hasta que aparezca Complete Payment.
:::
