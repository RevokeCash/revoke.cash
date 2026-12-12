---
title: 'Actualización Trimestral: T2 2025'
description: El segundo trimestre de 2025 fue un gran hito para Revoke.cash y para todo el ecosistema web3, con la llegada de la esperada actualización Pectra a la red principal de Ethereum. Esta actualización llevó la abstracción de cuentas a las carteras normales, y Revoke.cash fue la primera aplicación compatible con ella.
date: 2025-06-30
author: Rosco Kalis
---

# Actualización Trimestral: T2 2025

El segundo trimestre de 2025 fue un gran hito para Revoke.cash y para todo el ecosistema web3, con la llegada de la esperada actualización **Pectra** a la red principal de Ethereum. Esta actualización llevó por primera vez la abstracción de cuentas y las funciones de smart wallet a las carteras *normales*, y Revoke.cash fue la **primera** aplicación compatible con ella.

También lanzamos la nueva pestaña **Delegaciones**, que te permite ver tus delegaciones activas en **Delegate.xyz** y **Warm.xyz**. Estas delegaciones permiten que una dirección actúe en nombre de otra, por ejemplo al verificar la propiedad de activos o al reclamar airdrops. Además, añadimos una nueva integración con Kerberus, lanzamos los patrocinios de gas y empezamos a recopilar estadísticas sobre el impacto que tiene Revoke.cash en el mundo web3.

## Actualización Pectra

Lo más destacado de Pectra es **EIP7702**, que dota a las EOA normales de capacidades de smart wallet. Esto abre la puerta a funciones de cartera más completas y a patrones de experiencia de usuario más potentes en todo el ecosistema. Y Revoke.cash fue la **primera** aplicación compatible con EIP7702 en la red principal de Ethereum desde el momento en que se activó la actualización.

::img{src="/assets/images/blog/2025/update-q2/batch-revoke.jpg" alt="Batch Revoke" width="2160" height="1520"}

Con esta actualización, nuestro sistema de revocación por lotes da un gran salto adelante: ahora por fin puedes **revocar varias autorizaciones en una sola transacción**, lo que reduce drásticamente la fricción de limpiar permisos antiguos o peligrosos. Es una de las mayores mejoras en la experiencia de usuario de las carteras en años, y nos entusiasma seguir construyendo sobre ella.

## Pestaña de Delegaciones

Este trimestre lanzamos la nueva pestaña **Delegaciones**, que te permite ver tus delegaciones activas en **Delegate.xyz** y **Warm.xyz**. Estas delegaciones permiten que una dirección actúe en nombre de otra, por ejemplo al verificar la propiedad de activos o al reclamar airdrops.

::img{src="/assets/images/blog/2025/update-q2/delegations-tab.jpg" alt="Delegations Tab" width="3456" height="1924"}

Las delegaciones pueden mejorar de forma significativa tu configuración de seguridad, ya que te permiten usar una hot wallet para las interacciones mientras mantienes tu cold wallet sin conexión. Sin embargo, si la cartera delegada (la hot wallet) llega a verse comprometida, es esencial revocar estos permisos rápidamente para que un atacante no pueda suplantarte.

Es importante tener en cuenta que estas delegaciones son **distintas** de las **delegaciones EIP7702**, que *solo* se pueden revocar dentro de tu aplicación de cartera.

## Integración con Kerberus

Nos hemos asociado con **Kerberus**, una empresa de seguridad líder que ofrece herramientas avanzadas para identificar dominios maliciosos y prevenir ataques de phishing.

::img{src="/assets/images/blog/2025/update-q2/kerberus-integration.jpg" alt="Kerberus Integration" width="2044" height="1150"}

Nuestra colaboración con Kerberus ha sido todo un éxito, y este trimestre hemos podido lanzar dos grandes mejoras:

- Una **página dedicada de Escáner de Dominios**, impulsada por Kerberus, donde puedes comprobar rápidamente si es seguro visitar un sitio web.
- **Análisis automático de sitios web dentro de la extensión de navegador de Revoke**: cada vez que aparece la extensión, ahora ejecuta una comprobación de seguridad impulsada por Kerberus sobre el sitio que estás viendo en ese momento.

## Patrocinio de Gas

Nos asociamos con **Candide** para ofrecer **una revocación por lotes a la semana con el gas patrocinado** a todos los usuarios de Revoke.cash. Esto te permite limpiar tus autorizaciones gratis una vez por semana. Por ahora, esta iniciativa funciona como una oferta por tiempo limitado del **Verano de la Seguridad**, pero puede que la ampliemos en función del interés y del uso.

## Estadísticas de Pérdidas Evitadas

Como bien público, dependemos de subvenciones y donaciones para continuar nuestro trabajo. Creemos que esta financiación debería venir sobre todo de las blockchains y las fundaciones, pero hemos notado que muchas de estas organizaciones no están dispuestas a financiar proyectos de bienes públicos.

::img{src="/assets/images/blog/2025/update-q2/prevented-losses.png" alt="Prevented Losses Statistics" width="1920" height="1080"}

Para ayudar a mostrar el impacto de nuestro trabajo, hemos empezado a recopilar estadísticas sobre el impacto que tiene Revoke.cash en el mundo web3, respaldadas por cifras de nuestro monitoreo onchain. Es un trabajo en curso, pero hasta ahora ha sido una gran forma de mostrar el impacto de nuestro trabajo, y esperamos que nos ayude a conseguir más financiación.

## El Equipo de Revoke.cash en ETH Bucharest

::img{src="/assets/images/blog/2025/update-q2/eth-bucharest.jpg" alt="Revoke.cash Team at ETH Bucharest" width="1920" height="1080"}

Nuestro equipo asistió a **ETH Bucharest**, donde tuvimos la oportunidad de conectar con desarrolladores, investigadores y usuarios de todo el ecosistema. Eventos como este nos ayudan a entender las necesidades de nuestros usuarios y a afinar nuestra hoja de ruta para ofrecer mejores herramientas de protección. También son una oportunidad para ayudar a concienciar a la gente sobre los riesgos de las autorizaciones de tokens y sobre cómo mantenerse a salvo.

## Nuevos Exploits

Seguimos rastreando y documentando la actividad de exploits en todo el ecosistema. En junio se produjo un incidente menor pero notable relacionado con contratos obsoletos de **Bankroll Network**. El proyecto llevaba mucho tiempo abandonado, pero los usuarios que conservaban autorizaciones de tokens seguían siendo vulnerables.

- [Hackeo de Bankroll Network](/exploits/bankroll-network)

Esto refuerza una lección clave: incluso las autorizaciones antiguas e inactivas pueden suponer un riesgo, y la limpieza periódica sigue siendo una de las formas más sencillas de mantenerse a salvo.

## Nuevas Redes Compatibles

Hemos añadido algunas redes más a nuestra lista de más de 100 redes compatibles, que no deja de crecer.

- [Lens](/token-approval-checker/lens)
- [Plume](/token-approval-checker/plume)
- [Zircuit](/token-approval-checker/zircuit)
- [Sophon](/token-approval-checker/sophon)
- [XDC](/token-approval-checker/xdc)
- [BasedAI](/token-approval-checker/basedai)
