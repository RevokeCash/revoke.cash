---
title: 'Actualización Mensual: Marzo de 2024'
description: En marzo nos asociamos con ScamSniffer para mostrar alertas en el Panel de Revoke.cash, como primer paso para ofrecer más información sobre el riesgo de cada autorización de tokens. También implementamos algunas mejoras y refactorizaciones importantes.
date: 2024-03-31
author: Rosco Kalis
---

# Actualización Mensual: Marzo de 2024

En marzo dimos un primer paso para ofrecer más información sobre el riesgo de cada autorización de tokens. Nos asociamos con ScamSniffer para mostrar alertas en el Panel de Revoke.cash usando su lista de bloqueo. También hicimos mucha refactorización y otras tareas de mantenimiento parecidas para mejorar el rendimiento y la estabilidad de Revoke.cash.

## Revoke x ScamSniffer

Con nuestras herramientas de seguridad siempre intentamos ayudar a nuestros usuarios a mantenerse a salvo. Con ese fin nos hemos asociado con ScamSniffer para mostrar alertas en el Panel de Revoke.cash usando su lista de bloqueo. Cuando una de tus autorizaciones de tokens esté en la lista de bloqueo de ScamSniffer, verás una advertencia en el Panel de Revoke.cash. Esto ayudará a identificar posibles estafas y a mantener tus fondos a salvo.

::img{src="/assets/images/blog/2024/monthly-update-march/scamsniffer.jpg" alt="Revoke x ScamSniffer" width="2000" height="1000"}

Este es un primer paso para ofrecer más información sobre el riesgo de cada autorización de tokens. Queremos ampliar esta función en el futuro para dar más información sobre los riesgos asociados a cada una de tus autorizaciones de tokens, de modo que puedas tomar decisiones informadas sobre cuáles revocar.

## Correcciones, Mejoras y Refactorización

Este mes hicimos mucha refactorización y otras tareas de mantenimiento parecidas. La mayor parte de este trabajo iba dirigida a mejorar el rendimiento y la estabilidad de Revoke.cash, por ejemplo actualizando a las últimas versiones de Viem y Wagmi, añadiendo más despliegues de Multicall3 y mejorando nuestros filtros de tokens de spam. También hicimos cambios en nuestro sistema de compatibilidad con redes para que sea más fácil añadir nuevas redes en el futuro.

## Nuevos Exploits

En marzo vimos dos grandes exploits blackhat y una importante operación de rescate whitehat. La plataforma DeFi Dolomite sufrió un exploit en uno de sus antiguos contratos de 2019, ya obsoleto. Aunque este contrato llevaba años fuera de servicio, los usuarios seguían teniendo autorizaciones activas para él y perdieron cerca de 2 millones de dólares. Los usuarios del exchange descentralizado Unizen también perdieron más de 2 millones de dólares. Por último, el DEX ParaSwap descubrió una vulnerabilidad en sus propios contratos y pudo rescatar la mayor parte de los fondos vulnerables en nombre de sus usuarios.

- [Hackeo de Unizen](/exploits/unizen)
- [Hackeo Whitehat de ParaSwap](/exploits/paraswap)
- [Hackeo de Dolomite](/exploits/dolomite)

## Nuevas Redes Compatibles

Aunque ya admitimos más de 80 redes blockchain diferentes, siempre buscamos añadir más. Y en marzo añadimos compatibilidad con 7 redes nuevas y 2 redes de prueba nuevas, con lo que el total supera las 90 redes compatibles.

Nuevas redes principales:

- [Degen Chain](/token-approval-checker/degen-chain)
- [Merlin](/token-approval-checker/merlin)
- [Fraxtal](/token-approval-checker/fraxtal)
- [Beam](/token-approval-checker/beam)
- [inEVM](/token-approval-checker/inevm)
- [Immutable zkEVM](/token-approval-checker/immutable-zkevm)
- [zkLink Nova](/token-approval-checker/zklink-nova)

Nuevas redes de prueba:

- [Beam Testnet](/token-approval-checker/beam-testnet)
- [Redstone Holesky](/token-approval-checker/redstone-holesky)
