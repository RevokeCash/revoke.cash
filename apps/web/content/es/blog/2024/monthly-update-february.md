---
title: 'Actualización Mensual: Febrero de 2024'
description: En febrero hicimos algunas mejoras muy necesarias en el Panel de Firmas. Para ello contamos con la ayuda de colaboradores externos a través del reto 30 Days of Web3, que continuó desde enero.
date: 2024-02-29
author: Rosco Kalis
---

# Actualización Mensual: Febrero de 2024

En febrero hicimos algunas mejoras muy necesarias en el Panel de Firmas. El panel de firmas había sido una fuente de confusión para muchos usuarios, así que era hora de mejorar nuestra interfaz para que fuera más fácil de entender y despejar parte de esa confusión. Para ello contamos con la ayuda de colaboradores externos a través del reto 30 Days of Web3, que continuó desde enero. Esperamos seguir atrayendo a nuevos colaboradores a nuestro repositorio durante el resto de 2024.

## Mejoras en el Panel de Firmas

Ha pasado cerca de un año desde que lanzamos el Panel de Firmas, y durante este tiempo ha causado confusión a los usuarios con frecuencia. Hemos intentado ayudar a formar a los usuarios publicando artículos sobre las firmas Permit y añadiendo más información al propio panel. Pero hemos llegado a la conclusión de que tenemos que esforzarnos más en mostrar en lugar de contar.

La dificultad del Panel de Firmas es que se trata de un tema complejo y cuesta explicarlo de una forma fácil de entender. El mayor problema es que las firmas son offchain, lo que significa que nunca podemos mostrar una imagen completamente exacta de qué firmas hay que cancelar.

::img{src="/assets/images/blog/2024/monthly-update-february/signatures-dashboard.png" alt="Signatures Dashboard Improvements" width="2552" height="1530"}

Por desgracia, no podemos resolver el problema de comunicar qué firmas hay que cancelar, pero esperamos poder dar más información sobre cuáles no hace falta cancelar (otra vez). Como las firmas son offchain, nunca podemos estar 100 % seguros de si alguien ha firmado una firma desde su última cancelación, pero sí podemos mostrar la última vez que se canceló una firma. Esto es lo que hemos añadido al Panel de Firmas en febrero.

Además, también queremos asegurarnos de que los usuarios no cancelen por accidente la misma firma varias veces. Hemos notado que esto pasa bastante a menudo, porque la gente no está segura de si su cancelación se ha completado, ya que las posibles firmas siguen apareciendo en la lista. De nuevo, estas posibles firmas _tienen_ que seguir en la lista porque son offchain. Y creemos que no pasa nada siempre que los usuarios sepan que su cancelación se ha completado.

Con la nueva columna "Última Cancelación" esperamos mostrar a los usuarios que su cancelación se ha completado y que no tienen que volver a cancelar la misma firma. Además, también bloqueamos las cancelaciones de firmas que se han cancelado en las últimas 24 horas. Esto debería ayudar a evitar que los usuarios cancelen por accidente la misma firma varias veces.

## 30 Days of Web3

En enero dimos comienzo al reto [30 Days of Web3](https://onchainsquad.com/onchainsquad.com/hackathons/30-days-of-web3/). Y en febrero continuó y llegó a su fin. Es un reto para que los proyectos de código abierto consigan más colaboradores y para ayudar a los nuevos colaboradores a dar sus primeros pasos. Estamos muy contentos con las contribuciones que recibimos y tenemos ganas de ver si podemos seguir atrayendo a nuevos colaboradores a nuestro repositorio durante el resto de 2024.

Como parte del reto 30 Days of Web3, hemos visto muchas contribuciones nuevas, pequeñas y grandes, tanto en enero como en febrero. Desde luego, fue muy agradable ver a tanta gente contribuir, y también fue un reto para nosotros guiar bien a estos nuevos colaboradores. En algunos casos nos dimos cuenta de que las incidencias que habíamos etiquetado como "good first issue" no siempre eran tan fáciles como pensábamos. Así que muchas veces tuvimos que intervenir y echar una mano con las más difíciles.

Esta es la lista completa de pull requests que crearon colaboradores externos en enero y febrero como parte del reto 30 Days of Web3:

- Añadir una función de búsqueda a los menús desplegables de selección de red ([#180](https://github.com/RevokeCash/revoke.cash/pull/180))
- Añadir un indicador para las autorizaciones antiguas ([#177](https://github.com/RevokeCash/revoke.cash/pull/177))
- Añadir la columna "Última Cancelación" al Panel de Firmas ([#187](https://github.com/RevokeCash/revoke.cash/pull/187))
- Filtrar las firmas de mercados en función de las autorizaciones activas ([#176](https://github.com/RevokeCash/revoke.cash/pull/176))
- Mantener el foco en los menús desplegables de selección de red ([#192](https://github.com/RevokeCash/revoke.cash/pull/192))
- Asegurar que el dato de "Última Actualización" se actualice después de editar una autorización ([#194](https://github.com/RevokeCash/revoke.cash/pull/194))
- Añadir las redes Darwinia y Crab ([#195](https://github.com/RevokeCash/revoke.cash/pull/195))
- Correcciones de erratas ([#191](https://github.com/RevokeCash/revoke.cash/pull/191))

## Nuevos Exploits

En febrero vimos dos grandes exploits. En el hackeo de Seneca se robaron más de 6 millones de dólares en fondos de usuarios. Este exploit afectó a todos los usuarios que tenían autorizaciones de tokens activas para el protocolo DeFi [Seneca](https://senecaprotocol.com/). En el hackeo de Concentric se robaron cerca de 2 millones de dólares a los usuarios del protocolo DeFi Concentric.

Hemos creado un comprobador de exploits para este caso, así que puedes ver si te afecta a continuación.

- [Hackeo de Seneca](/exploits/seneca)
- [Hackeo de Concentric](/exploits/concentric)

## Nuevas Redes Compatibles

Aunque ya admitimos más de 70 redes blockchain diferentes, siempre buscamos añadir más. Y en febrero añadimos compatibilidad con 6 redes nuevas, con lo que el total supera las 80 redes compatibles.

Nuevas redes principales:

- [Blast](/token-approval-checker/blast)
- [ZetaChain](/token-approval-checker/zetachain)
- [Mode](/token-approval-checker/mode)
- [RARI Chain](/token-approval-checker/rari-chain)
- [Darwinia](/token-approval-checker/darwinia)
- [Crab](/token-approval-checker/crab)

Nuevas redes de prueba:

- [Blast Sepolia](/token-approval-checker/blast-sepolia)
- [Berachain Artio](/token-approval-checker/berachain-artio)
