---
title: 'Actualización Trimestral: T1 2025'
description: Hemos introducido mejoras importantes pensadas para los usuarios de smart wallets. Con la nueva compatibilidad con la revocación por lotes de autorizaciones mediante smart wallets, revocar varias autorizaciones a la vez es más fácil que nunca.
date: 2025-03-31
author: Rosco Kalis
---

# Actualización Trimestral: T1 2025

En el primer trimestre de 2025 hemos introducido mejoras importantes pensadas para los usuarios de smart wallets. Con la nueva compatibilidad con la revocación por lotes de autorizaciones mediante smart wallets, revocar varias autorizaciones a la vez es más fácil que nunca, y además ahorras en tarifas de gas.

También hemos añadido funciones pensadas para los usuarios de Abstract Global Wallet, que les ayudan a revocar sus claves de sesión cuando lo necesiten, hemos ampliado nuestros indicadores de riesgo y hemos lanzado una nueva e interesante integración con Fairside, el único proveedor de seguros cripto que ofrece protección contra los vaciados de carteras por phishing e ingeniería social.

## Compatibilidad con Smart Wallets

En octubre del año pasado lanzamos la revocación *por lotes* de autorizaciones. Era una función que muchos usuarios llevaban tiempo pidiendo, y nos alegra haberla lanzado por fin. Debido a limitaciones técnicas, estas revocaciones *por lotes* todavía tienen que hacerse en varias transacciones en cola. Pero cuando los usuarios usan smart wallets, como [Ambire](https://ambire.com/), [Abstract Global Wallet](https://www.abs.xyz/) o [Safe](https://safe.global/), es técnicamente posible agrupar todas estas revocaciones en una sola transacción.

Aunque nuestra implementación inicial de la revocación por lotes no era compatible con esta funcionalidad, nos alegra contarte que ya hemos lanzado la revocación por lotes de autorizaciones con smart wallets. Así que, si usas una de estas smart wallets, ahora puedes agrupar todas tus revocaciones en una sola transacción y ahorrar en tarifas de gas.

## Pestaña de Sesiones de Abstract

Abstract lanzó su red principal en enero, y una de las grandes novedades que llegaron con la red es la Abstract Global Wallet. Esta cartera presume de varias funciones de abstracción de cuentas, entre ellas el concepto de "Sesiones". Estas sesiones te permiten dar permiso a otras carteras para firmar transacciones en tu nombre. En ese sentido se parecen a las autorizaciones de tokens, pero con un alcance mucho más amplio.

::img{src="/assets/images/blog/2025/update-q1/abstract-sessions.jpg" alt="Abstract Sessions" width="1270" height="560"}

Poco después del lanzamiento de la red principal de Abstract, unos cuantos actores maliciosos abusaron de estas sesiones para robar fondos a los usuarios. Esto demostró que hacía falta una forma de revocar estas sesiones, y hemos añadido una nueva pestaña al sitio web para hacer precisamente eso.

## Integración de la Cobertura de Fairside

Fairside es el único proveedor de cobertura cripto que ofrece protección contra los vaciados de carteras por phishing e ingeniería social, la forma más habitual en que los usuarios pierden fondos hoy en día. Por una pequeña cuota anual, Fairside cubre las carteras frente a pérdidas por phishing, malware y otras formas de ingeniería social.

::img{src="/assets/images/blog/2025/update-q1/fairside-integration.jpg" alt="Fairside Coverage Integration" width="1200" height="600"}

Hemos colaborado estrechamente con Fairside en esta integración, y nos entusiasma ponerla por fin en tus manos. La nueva pestaña **Cobertura** muestra ahora el estado de la cobertura de cada una de tus carteras, junto con un enlace directo a Fairside donde puedes contratar o gestionar tu cobertura.

## Indicadores de Riesgo Mejorados

También hemos mejorado el motor de riesgo que lanzamos inicialmente en 2024. Hemos añadido más indicadores de riesgo para detectar posibles estafas y otras autorizaciones de tokens maliciosas. Además, hemos corregido algunos de los indicadores de riesgo que habíamos añadido antes para que funcionen de forma más coherente y fiable.

## Correcciones, Mejoras y Refactorización

Por motivos de seguridad y rendimiento, es importante mantenernos al día con las últimas versiones principales de nuestras dependencias más grandes. Este trimestre hemos dado el salto a **Next.js v15**, la última versión estable de Next.js. Con ello también hemos actualizado nuestras otras dependencias a sus últimas versiones, como **Viem**, **Wagmi** y **React**.

## Nuevos Exploits

Por desgracia, el año empezó con algunos exploits nuevos de contratos inteligentes que hemos añadido a nuestra [sección de exploits](/exploits). Por suerte, estos exploits fueron relativamente pequeños en comparación con algunos de los que hemos visto en los últimos años. Si has interactuado con alguna de estas plataformas afectadas en el pasado, te recomendamos que compruebes tus autorizaciones con nuestros comprobadores de exploits.

- [Hackeo de Orange Finance](/exploits/orange)
- [Hackeo de Moby Trade](/exploits/moby-trade)

## Nuevas Redes Compatibles

Hemos añadido un montón de redes a nuestra lista de más de 100 redes compatibles, que no deja de crecer.

- [Abstract](/token-approval-checker/abstract)
- [Ink](/token-approval-checker/ink)
- [Sonic](/token-approval-checker/sonic)
- [HyperEVM](/token-approval-checker/hyperevm)
- [Unichain](/token-approval-checker/unichain)
- [Berachain](/token-approval-checker/berachain)
- [Story](/token-approval-checker/story)
- [Soneium](/token-approval-checker/soneium)
- [Gravity Alpha](/token-approval-checker/gravity-alpha)
- [Telos EVM](/token-approval-checker/telos-evm)
- [Flow EVM](/token-approval-checker/flow-evm)
- [Superposition](/token-approval-checker/superposition)
- [Ronin](/token-approval-checker/ronin)
- [Shido](/token-approval-checker/shido)
- [Neo X](/token-approval-checker/neo-x)
- [Ethernity](/token-approval-checker/ethernity)
- [Monad Testnet](/token-approval-checker/monad-testnet)
- [Creator Chain Testnet](/token-approval-checker/creator-chain-testnet)
