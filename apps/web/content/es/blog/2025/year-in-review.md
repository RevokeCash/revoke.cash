---
title: 'Resumen del Año: 2025'
description: En 2025 lanzamos la revocación por lotes en una sola transacción, posible gracias a los nuevos estándares EIP7702, y también pudimos añadir algunas funciones que llevaban mucho tiempo en nuestra lista de pendientes, como la pestaña de historial y la pestaña de delegaciones.
date: 2025-12-31T13:00:00Z
author: Rosco Kalis
---

# Resumen del Año: 2025

2025 trajo grandes mejoras en la experiencia de usuario de Revoke.cash. La mayor de ellas fue la introducción de la revocación por lotes en una sola transacción, posible gracias al nuevo estándar EIP7702 en la red principal de Ethereum y en varias redes más. También pudimos añadir algunas funciones que llevaban mucho tiempo en nuestra lista de pendientes, como la pestaña de historial y la pestaña de delegaciones.

## Revocación por Lotes en una Sola Transacción

Introdujimos la revocación por lotes en 2024, pero entonces solo era posible revocar por lotes mediante varias transacciones en cola. Ya era una gran mejora en comodidad, pero seguía sin ser posible revocar por lotes en una sola transacción, debido a la forma en que funcionan los estándares de tokens ERC20 y ERC721.

::img{src="/assets/images/blog/2025/update-q2/batch-revoke.jpg" alt="Batch Revoke" width="2160" height="1520"}

Sin embargo, todo esto cambió con la introducción del nuevo estándar EIP7702 en la red principal de Ethereum y en varias redes más. Este estándar hace posible la abstracción de cuentas, cuya función más importante es la capacidad de agrupar varias acciones en una sola transacción.

Trabajamos duro y conseguimos usar este nuevo estándar para lanzar la revocación por lotes en una sola transacción en cuanto el estándar se activó, lo que nos convirtió en la primera aplicación compatible con él. Esto supone una mejora enorme en la experiencia de usuario de Revoke.cash, ya que el tiempo dedicado a revocar autorizaciones pasa de minutos a segundos.

## Pestañas de Historial, Delegaciones y Cobertura

Inspeccionar y revocar autorizaciones de tokens siempre ha sido *la* funcionalidad principal de Revoke.cash. Sin embargo, no es lo *único* que importa en el mundo de la seguridad cripto. Por eso nos alegra haber podido empezar a ampliar el alcance de Revoke.cash para incluir más funciones relacionadas con la seguridad. A lo largo de 2025 añadimos tres nuevas pestañas al panel de cuenta de Revoke.cash: **Historial**, **Delegaciones** y **Cobertura**.

::img{src="/assets/images/blog/2025/update-q4/history-tab.jpg" alt="History Tab" width="2000" height="1000"}

En la pestaña **Historial** puedes ver una lista de todas las acciones de autorización y revocación que ha realizado tu cartera. Esto puede ser muy útil cuando eres víctima de una estafa o un hackeo, ya que te permite ver exactamente cómo y cuándo se concedieron tus autorizaciones.

En la pestaña **Delegaciones** puedes ver una lista de todas las delegaciones que tu cartera tiene activas. Esto incluye las delegaciones realizadas a través de plataformas de delegación como **Delegate.xyz** y **Warm.xyz**, pero también las delegaciones EIP7702.

::img{src="/assets/images/blog/2025/update-q2/delegations-tab.jpg" alt="Delegations Tab" width="3456" height="1924"}

En la pestaña **Cobertura** puedes gestionar el seguro / la cobertura cripto de tu cartera. La versión actual solo es compatible con Fairside, pero tenemos previsto añadir otros proveedores de cobertura en el futuro, como Nexus Mutual.

## Novedades del Equipo

Revoke.cash empezó como un proyecto en solitario allá por 2019, pero en 2024 el equipo creció con la incorporación de [Dries](https://x.com/Steen3S) y [WiiMee](https://x.com/wiimee) como miembros a tiempo parcial: Dries ayudaba con el desarrollo de Revoke.cash, y WiiMee con el contenido educativo y la relación con la comunidad. Dries tenía sus propios proyectos paralelos, y en 2025 su empresa creció hasta el punto de que tuvo que dedicarse a ella a tiempo completo.

Durante un tiempo en 2025, [Chidozie](https://x.com/abraham_loner) también se unió al equipo como ingeniero de software a tiempo parcial, pero por desgracia los ingresos han sido muy bajos en 2025, y decidimos que teníamos que mantener el equipo lo más pequeño posible. Al mismo tiempo, sí incorporamos a Stefan en un puesto de desarrollo de negocio a tiempo parcial para que nos ayudara a encontrar nuevas fuentes de financiación y alianzas con las que recuperar los ingresos.

## Monetización y Sostenibilidad

Revoke.cash siempre ha sido un bien público, financiado íntegramente con subvenciones, donaciones y otras iniciativas de financiación de bienes públicos. Sin embargo, en todo el ecosistema cripto hemos notado un descenso considerable de la financiación de bienes públicos, y se ha vuelto imposible mantener nuestro proyecto sin un modelo de financiación sostenible.

Durante la mayor parte del año intentamos encontrar nuevas fuentes de subvenciones y de financiación de bienes públicos, incluso incorporamos a Stefan al equipo para ayudar con esto, y empezamos a recopilar datos sobre el impacto que tiene Revoke.cash en el mundo web3. Pero, por desgracia, esto tampoco se tradujo en ninguna financiación nueva.

::img{src="/assets/images/blog/2025/update-q2/prevented-losses.png" alt="Prevented Losses Statistics" width="1920" height="1080"}

Como ninguna fundación ha estado dispuesta a aportar las subvenciones tan necesarias para sostener Revoke.cash como bien público, tuvimos que tomar la difícil decisión de empezar a monetizar el propio servicio para poder mantenerlo. Aunque esto implica que tenemos que empezar a cobrar a nuestros usuarios por algunas funciones, nuestra filosofía no cambia: Revoke.cash sigue siendo un bien público gratuito y de código abierto. Todas las herramientas de seguridad principales seguirán siendo totalmente gratuitas, mientras que las funciones adicionales de comodidad estarán disponibles a cambio de una tarifa.

::img{src="/assets/images/blog/2025/update-q4/batch-revoke-fee.jpg" alt="Batch Revoke Fee" width="2000" height="1000"}

Para poner en marcha este modelo de monetización, hemos introducido una tarifa de revocación por lotes. Se trata de una pequeña tarifa única que pagas cuando revocas tus autorizaciones por lotes. Siempre puedes revocar las autorizaciones una por una de forma gratuita, pero si quieres ahorrar tiempo agrupándolas, ahora pagarás una tarifa de 1,50 dólares por lote. De cara a 2026, tenemos previsto añadir al servicio más funciones de pago, centradas en mejorar la experiencia de usuario y en hacer que sea aún más fácil mantenerse a salvo en el mundo web3.

## Exploits de Autorizaciones de Tokens

En cuanto a exploits de autorizaciones de tokens, 2025 fue un año relativamente bueno, sin ningún exploit de tamaño descomunal. Sí vimos bastantes exploits pequeños y unos pocos de varios millones de dólares, pero en general el año fue relativamente tranquilo. Al final, en 2025 hubo 9 exploits de autorizaciones de tokens con algo más de 6 millones de dólares en fondos robados, un descenso considerable frente a los 80 millones de dólares robados en 2024.

Todavía no está claro si el descenso de los exploits de autorizaciones de tokens se debe a mejores prácticas de seguridad o a otros factores externos. Esperamos que mucha gente siga usando Revoke.cash para mantener estas pérdidas al mínimo también en 2026.

## Mirando Hacia 2026

El gran foco de 2026 está en la sostenibilidad como empresa y como bien público. Llevamos más de seis años trabajando duro para mantener a salvo a nuestros usuarios y prestar un apoyo valioso al mundo web3, y ahora tenemos que asegurarnos de que podemos seguir haciéndolo durante los próximos seis años sin tener que dedicar mucho tiempo a perseguir financiación.

Una gran parte de nuestra estrategia para 2026 consiste en centrarnos en mejorar la experiencia de usuario de Revoke.cash y en ofrecer más orientación a nuestros usuarios sobre cómo mantenerse a salvo en el mundo web3. Si hay algo que te gustaría ver en 2026, ¡cuéntanoslo!
