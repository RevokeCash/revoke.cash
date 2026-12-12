---
title: 'Actualización Mensual: Agosto de 2023'
description: En agosto añadimos compatibilidad con las autorizaciones de Permit2, una forma novedosa de habilitar firmas Permit sin gas para todos los tokens ERC20. También ampliamos nuestra sección Aprender con artículos que explican cómo funcionan las firmas Permit sin gas y dónde encaja Permit2.
date: 2023-08-31
author: Rosco Kalis
---

# Actualización Mensual: Agosto de 2023

En agosto añadimos compatibilidad con las autorizaciones de Permit2, una forma novedosa de habilitar firmas Permit sin gas para todos los tokens ERC20, desarrollada por Uniswap. También ampliamos nuestra sección Aprender con artículos que explican cómo funcionan las firmas Permit sin gas y dónde encaja Permit2. Y hemos hecho algunas correcciones y mejoras generales más. Sigue leyendo para saber más sobre lo que hemos estado haciendo en agosto.

## Compatibilidad con las Autorizaciones de Permit2

Permit2 es un sistema que Uniswap desarrolló a finales de 2022 para habilitar firmas Permit sin gas para todos los tokens ERC20, además de añadir otras mejoras a las autorizaciones de tokens, como las autorizaciones con caducidad. Sin embargo, Permit2 también introduce algunos factores de riesgo adicionales que aumentan tu superficie de riesgo al interactuar con sitios web fraudulentos. Mientras que la mayoría de las estafas basadas en autorizaciones solo pueden robar un token a la vez, todos los tokens autorizados a través de Permit2 se pueden robar de una sola vez.

::img{src="/assets/images/learn/approvals/what-is-permit2/permit2-approvals.png" alt="Permit2 Approval Management" width="1751" height="986"}

Debido a este riesgo añadido, es importante que estas autorizaciones basadas en Permit2 se puedan revocar correctamente, sobre todo porque este tipo de estafas va en aumento. Nuestros amigos de [ScamSniffer](https://www.scamsniffer.io/) se apresuraron a ofrecer una herramienta para revocar estas autorizaciones de Permit2 hace unos meses, pero nos alegra anunciar que ahora también hemos añadido compatibilidad con las autorizaciones de Permit2 en Revoke.cash, para que puedas gestionarlas junto con tus autorizaciones normales.

## Nuevos Artículos en Aprender

Con nuestra nueva compatibilidad con las autorizaciones de Permit2, también es importante ofrecer formación sobre las ventajas y los riesgos de un sistema como Permit2. Así que este mes publicamos dos nuevos artículos en Aprender. El [primer artículo](/learn/approvals/what-are-eip2612-permit-signatures) explica cómo funcionan las firmas Permit sin gas _normales_. Y el [segundo artículo](/learn/approvals/what-is-permit2) se apoya en lo explicado en el primero para explicar dónde encaja Permit2 y qué ventajas y riesgos aporta.

## Correcciones y Mejoras

Además de estos cambios más grandes, también hacemos constantemente pequeñas actualizaciones que mejoran la experiencia general de uso de Revoke.cash y mantienen el sitio web en funcionamiento. Este mes hemos mejorado la página de Preguntas Frecuentes, hemos solucionado algunos problemas con ciertas carteras de navegador y hemos trabajado un poco más para combatir los tokens de spam. También nos hemos centrado en mejorar las puntuaciones de rendimiento web y hemos reducido el tamaño de las imágenes para mejorar los tiempos de carga.

## Gitcoin Grants 18

Agosto fue un mes importante para muchos proyectos que construyen bienes públicos en el ecosistema de Ethereum. Gitcoin Grants ha vivido un periodo de transición este año, y en la ronda anterior, en mayo, los costes de gas fueron muy altos, lo que hizo que muchos proyectos recibieran menos donaciones de lo habitual. Revoke.cash recibió igualmente mucho apoyo de la comunidad, pero muchos de nuestros usuarios también nos dijeron que les habría gustado donar si las tarifas de transacción hubieran sido más bajas.

::img{src="/assets/images/blog/2023/monthly-update-august/gitcoin-grants-18.jpg" alt="Revoke.cash on Gitcoin Grants 18" width="1333" height="750"}

En esta ronda, Gitcoin usó Optimism para recibir donaciones en L2 y ofrecer tarifas de transacción más bajas. Esto hizo que muchos proyectos, incluido Revoke.cash, recibieran muchas más donaciones. Terminamos Gitcoin Grants 18 con más de 30.000 dólares donados por más de 15.000 personas, lo que la convierte, con diferencia, en nuestra ronda de Gitcoin Grants más exitosa hasta la fecha. Estamos muy agradecidos por todo el apoyo que seguimos recibiendo de nuestra increíble comunidad y nos entusiasma hacer que Revoke.cash sea aún mejor para todos.

## Nuevas Redes Compatibles

Aunque ya admitimos más de 40 redes blockchain diferentes, siempre buscamos añadir más. Y en agosto añadimos compatibilidad con 3 redes nuevas.

- [Mantle](/token-approval-checker/mantle)
- [Zora](/token-approval-checker/zora)
- [Horizen EON](/token-approval-checker/horizen-eon)
