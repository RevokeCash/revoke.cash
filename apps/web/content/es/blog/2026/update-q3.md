---
title: 'Actualización Trimestral: T3 2026'
description: En el tercer trimestre de 2026 lanzamos Revoke Premium y Ultimate. Tras el lanzamiento, añadimos la detección de transferencias aprobadas, incorporamos los NFT a tu Valor en Riesgo, ampliamos la revocación automática a más redes y abrimos el Cold Storage SBT a todo el mundo.
date: 2026-09-30
author: Rosco Kalis
---

# Actualización Trimestral: T3 2026

En el tercer trimestre de 2026 lanzamos Revoke Premium y Ultimate. Tras el lanzamiento, añadimos la detección de transferencias aprobadas, incorporamos los NFT a tu Valor en Riesgo, ampliamos la revocación automática a más redes y abrimos el Cold Storage SBT a todo el mundo.

## Revoke Premium y Ultimate Ya Están Disponibles

El 16 de julio lanzamos **Revoke Premium** y **Revoke Ultimate**, la mayor novedad de Revoke.cash desde su lanzamiento en 2019. Todo lo que usabas gratis antes del lanzamiento sigue siendo gratis.

Revoke Premium te ofrece un panel de control multicadena para hasta 10 carteras. Puedes consultar y gestionar tus autorizaciones de tokens, tu historial de autorizaciones y tu exposición a exploits en todas las redes compatibles desde un solo lugar, y revocar por lotes tantas veces como quieras sin pagar la tarifa de revocación por lotes.

Revoke Ultimate incluye todo lo de Premium y añade la **revocación automática**. Estableces tus reglas una sola vez y Revoke.cash revoca automáticamente en tu nombre las autorizaciones concedidas a contratos de riesgo o afectados por exploits y limpia las autorizaciones obsoletas, las 24 horas del día.

Lee el [anuncio completo](/blog/2026/introducing-revoke-premium-and-ultimate) para conocer todos los detalles, o el [análisis técnico en profundidad](/blog/2026/how-auto-revoking-works-under-the-hood) si quieres saber exactamente cómo funciona la revocación automática.

## Mejoras en la Revocación Automática

Seguimos mejorando la revocación automática después del lanzamiento.

- La revocación automática funciona ahora en 14 redes, frente a las 10 del lanzamiento.
- Además de con MetaMask, la revocación automática funciona ahora también con WalletChan.
- Cuando hay que revocar muchas autorizaciones al mismo tiempo, la revocación automática se ocupa ahora primero de las más importantes, en función del valor en riesgo y del riesgo del gastador.
- Ahora puedes filtrar el registro de actividad de la revocación automática, así que es más fácil encontrar una revocación concreta.

Encontrarás la lista completa de carteras y redes compatibles en la página [Cómo funciona la revocación automática](/premium/automated-revoking).

## Detección de Transferencias Aprobadas

Las autorizaciones permiten que los contratos muevan tus tokens. Con la **detección de transferencias aprobadas**, los suscriptores de Premium y Ultimate pueden ver cada transferencia en la que un contrato usó una de sus autorizaciones para mover sus tokens, y exactamente qué contrato lo hizo.

::img{src="/assets/images/blog/2026/update-q3/approved-transfers.jpg" alt="Approved Transfer Detection" width="2400" height="1260"}

Esto resulta especialmente útil después de un hackeo o una estafa, cuando quieres saber cómo salieron los tokens de tu cartera. Las transferencias aprobadas aparecen en tu historial de autorizaciones y funcionan en la mayoría de las redes compatibles.

## Los NFT en Tu Valor en Riesgo

Hasta ahora, el *Valor en Riesgo* del panel de autorizaciones solo contaba los tokens. Este trimestre hemos añadido los NFT. El panel muestra ahora cuántos NFT tienes de cada colección que has autorizado, y usa los precios floor de CoinGecko para incluirlos en tu Valor en Riesgo. Esto funciona en las 15 redes en las que CoinGecko tiene datos de NFT, y está disponible gratis para todo el mundo.

## El Cold Storage SBT, Ahora Abierto a Todo el Mundo

Cuando lanzamos el [Cold Storage SBT](/blog/2025/pudgy-penguins-revoke-cold-storage-sbt) con Pudgy Penguins el año pasado, necesitabas tener un Pudgy Penguin o un Lil Pudgy para reclamarlo. En septiembre lo abrimos a todo el mundo.

Tu cartera cumple los requisitos si no tiene autorizaciones de tokens activas en Ethereum, y si ha enviado al menos una transacción en Ethereum o tiene saldo de ETH. Visita la [página de reclamación](/cold-storage-sbt) para comprobar tu cartera, superar el cuestionario y acuñar tu SBT.

## Mejoras por Todas Partes

Además de las funciones más grandes, lanzamos una serie de pequeñas novedades y correcciones en todo el sitio.

- Revoke.cash cambia ahora tu cartera a la red correcta automáticamente cuando revocas, así que ya no hay un paso aparte de "cambiar de red"
- Hicimos más fiables las revocaciones por lotes enviando una por una las revocaciones en cola, y corregimos problemas de la revocación por lotes con MetaMask + Ledger, TokenPocket y varias carteras móviles
- Mejoramos la detección de tokens de spam, así que aparecen menos tokens falsos en tus autorizaciones
- Añadimos compatibilidad con los nombres de Wei Name Service (.wei) y Gwei Name Service (.gwei) en la barra de búsqueda
- Añadimos Glyph a la lista de carteras compatibles
- Añadimos una entrada a las preguntas frecuentes sobre las autorizaciones de NFT no estándar, aportada por [kocaemre](https://github.com/kocaemre)
- Varias correcciones menores de la interfaz y actualizaciones de dependencias

## Nuevos Exploits

Este trimestre se produjeron varios exploits nuevos. Añadimos cada uno de ellos a nuestra [sección de exploits](/exploits), junto con herramientas para comprobar las autorizaciones relacionadas con las plataformas afectadas.

- [Ataque de Gobernanza a BarnBridge](/exploits/barnbridge)
- [Hackeo de Lien Finance](/exploits/lien-finance)
- [Hackeo de Magic Eden / Limit Break](/exploits/magic-eden)

Estos tres exploits tuvieron como objetivo autorizaciones antiguas. BarnBridge cerró en 2023, Lien Finance llevaba años abandonado y Magic Eden dejó de usar el Payment Processor de Limit Break en 2024. En todos los casos, las autorizaciones que los usuarios concedieron hace años seguían activas, y los atacantes las usaron para llevarse fondos.

El hackeo de Magic Eden / Limit Break fue el mayor de todos. Los atacantes abusaron de un fallo en Payment Processor para llevarse NFT y vaciar tokens autorizados como WETH de cualquiera que aún tuviera autorizaciones concedidas a ese contrato. Las carteras que revocaron estas autorizaciones antes del ataque conservaron sus activos: más de 1.600 carteras, con unos 3,9 millones de dólares en NFT y tokens, incluidos 70 Bored Apes y 220 WETH.

::img{src="/assets/images/blog/2026/update-q3/magic-eden-hack.jpg" alt="Magic Eden Hack: $3.9M Saved by Revoking" width="2400" height="1350"}

También revisamos y verificamos todos los exploits de nuestra base de datos, y añadimos algunos exploits más antiguos que faltaban: [Liquid Crypto](/exploits/liquid-crypto), [Rico](/exploits/rico), [WINR](/exploits/winr) y un [exploit anterior de BasketDAO](/exploits/basketdao-2021). Además, cada página de exploit incluye ahora una explicación más extensa de lo que ocurrió y de lo que debes hacer.

Si interactuaste con alguno de estos proyectos, te recomendamos que revises tus autorizaciones.

## Cambios en las Redes

Este trimestre añadimos varias redes nuevas.

- [Arc](/token-approval-checker/arc)
- [Data Network](/token-approval-checker/data-network)
- [Doma](/token-approval-checker/doma)
- [Mythos](/token-approval-checker/mythos)
- [Animechain](/token-approval-checker/animechain)

También retiramos la compatibilidad con 30 redes, además de varias redes de prueba. Algunas de estas redes cerraron o anunciaron que van a cerrar, otras ya no tenían una infraestructura que funcionara ni fuentes de datos fiables, y otras apenas se usaban en Revoke.cash. Dar soporte a una red como es debido implica indexar todo su historial de autorizaciones y mantener sus fuentes de datos en funcionamiento, y preferimos dar soporte a menos redes pero bien antes que a muchas redes pero mal.

Las redes retiradas son BitTorrent Chain, Bitgert, CoinEx Smart Chain, Cronos, Darwinia, Degen Chain, Dogechain, EDU Chain, Elastos, Exosama, Gravity Alpha, Harmony, HashKey Chain, Lisk, Moonbeam, Moonriver, Nahmii, Neo X, Neon EVM, OctaSpace, Oasis Emerald, Oasis Sapphire, RARI Chain, Shimmer EVM, Story, Superposition, Syscoin, Velas, ZERO y Zircuit.

Revoke.cash sigue siendo compatible con más de 80 redes, y seguiremos añadiendo redes nuevas cuando tengan actividad real y fuentes de datos fiables.
