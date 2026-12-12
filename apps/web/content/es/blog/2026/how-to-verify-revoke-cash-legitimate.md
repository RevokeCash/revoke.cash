---
title: Cómo Verificar que Estás en el Revoke.cash Auténtico
description: Los sitios falsos de Revoke aparecen a las pocas horas de cualquier exploit de DeFi. Aquí tienes una lista de verificación paso a paso para confirmar que estás en la herramienta auténtica antes de conectar tu cartera.
date: 2026-06-25
author: PhishFort Team
---

# Cómo Verificar que Estás en el Revoke.cash Auténtico

El momento más peligroso para usar una herramienta de seguridad de DeFi es durante una emergencia de seguridad.

Cuando un aviso de exploit se difunde por Twitter, el instinto es actuar rápido: buscar Revoke, conectar la cartera y revocarlo todo. Esa urgencia es justo con lo que cuentan los estafadores. En las horas posteriores a cualquier gran hackeo de DeFi, aparecen interfaces falsas de Revoke en los resultados de búsqueda, en hilos de Twitter y en servidores de Discord. Son réplicas de Revoke.cash exactas hasta el último píxel. La única diferencia es que, si conectas tu cartera a ellas, te la vacían.

Esta guía te da una rutina de verificación concreta para seguir antes de conectar tu cartera, incluso bajo presión.

## La Regla Sencilla: Primero el Marcador, Nunca el Buscador

La protección más eficaz contra los sitios falsos de Revoke no te cuesta ningún esfuerzo ahora mismo: guarda **revoke.cash** en los marcadores de tu navegador hoy, antes de cualquier emergencia.

Durante un aviso de exploit, entra a través de tu marcador. No mediante una búsqueda. No mediante un enlace en un tuit. No mediante un enlace en un mensaje de Discord. Ni siquiera desde un canal en el que confías, porque esos canales también pueden verse comprometidos.

Si no tienes el marcador y necesitas encontrar el sitio en un momento de pánico:

1. Escribe **revoke.cash** directamente en la barra de direcciones
2. Confirma que la URL completa muestra **revoke.cash**, y no revoke-cash.app, revoke.cash.io, revokecash.com ni ninguna otra variación
3. Busca el icono del candado que confirma un certificado HTTPS válido antes de continuar

Eso es lo básico. Todo lo que viene a continuación son precauciones adicionales por si acaso.

## Verificación de la URL: Qué Comprobar Carácter por Carácter

Los dominios falsos de Revoke están diseñados para pasar inadvertidos en un vistazo rápido. Los navegadores móviles lo empeoran al recortar las URL. Esto es lo que debes comprobar:

El dominio correcto es: **revoke.cash**

Las falsificaciones habituales siguen patrones predecibles. Si la URL que estás viendo coincide con alguna de estas estructuras, cierra la pestaña de inmediato:

| Patrón | Ejemplos | Por qué resulta convincente |
|---------|----------|------------------------|
| Variantes con guion | revoke-cash.app, revoke-cash.pro, revoke-cash.store | El guion rompe el TLD **.cash** y lo convierte en algo que se lee como una ruta |
| Marca añadida como subdominio | revoke.cash-app.finance, revoke.securemycash.xyz | El nombre de la marca aparece delante de un dominio falso |
| Typosquatting | revokecash.com, revolecash.net, revokie.cash, revuke.cash | El dominio es un error ortográfico habitual de **revoke.cash** |
| Versiones | revoke-v3.cash, v3-revoke.cash | Se aprovecha de la ansiedad por actualizarse |
| Subdominios de plataformas | revokecash-hxl.pages.dev, revoke-cash-lahana.vercel.app | Infraestructura de CDN de confianza, parece legítimo |

Si tienes dudas: cierra la pestaña, abre una nueva y escribe revoke.cash directamente.

## La Lista de Verificación ante un Aviso de Exploit

Cuando veas un aviso urgente de "exploit" que te diga que revoques tus permisos de inmediato, repasa esta lista antes de hacer nada:

1. **¿El aviso procede de una única fuente?** Los incidentes de seguridad reales los cubren varios investigadores independientes en cuestión de minutos. Si ves un aviso de una sola cuenta y ninguna otra fuente creíble lo confirma, trátalo como una estafa hasta que se verifique.
2. **¿La cuenta que lo publica es la auténtica?** Busca directamente el nombre de usuario del investigador. Compara el número de seguidores, el historial de publicaciones y las insignias de verificación. Las cuentas falsas usan nombres como **@ZachXBT_** o **@CertiKAlert_** (con un guion bajo al final), o caracteres sustituidos que son invisibles en dispositivos móviles. Las cuentas reales de los investigadores tienen años de historial de publicaciones.
3. **¿El aviso enlaza directamente a una URL?** Los avisos de seguridad legítimos enlazan a los canales oficiales del proyecto o a dominios controlados por el proyecto. Un tuit "urgente" que incluye un enlace directo a una interfaz de revocación sin pasar por el proyecto oficial es casi con toda seguridad una estafa.
4. **¿Los comentarios están llenos de gente que dice que ya ha "salvado" sus fondos?** Eso es prueba social fabricada. Las redes de bots simulan víctimas y salvadores en los hilos de comentarios para crear una falsa urgencia. Trata una sección de comentarios llena de mensajes como "acabo de revocar, lo he salvado todo" como una señal de alarma, no como una confirmación.

Si falla aunque sea una de estas comprobaciones: detente. Entra en revoke.cash mediante tu marcador o escribiendo la URL directamente. Nunca a través del enlace del aviso.

## Herramientas de Navegador que Detectan las Falsificaciones Antes que Tú

Dos herramientas a nivel de navegador aportan una capa de detección adicional para los dominios maliciosos conocidos:

- [PhishFort NightHawk](https://nighthawk.phishfort.com): una extensión de navegador que coteja las URL con la base de datos de inteligencia de amenazas de PhishFort, actualizada continuamente, que incluye el inventario completo de dominios conocidos que suplantan a Revoke.cash.
- [Revoke Sidekick](https://chromewebstore.google.com/detail/revokecash-web3-scam-prot/nmniboccheadcclilkfkonokbcoceced): una extensión de navegador que realiza comprobaciones previas a las transacciones y detecta sitios web maliciosos.

Estas herramientas funcionan en segundo plano. Son más valiosas justo cuando es menos probable que tengas cuidado: en pleno momento de pánico.

## Qué Ha Descubierto PhishFort al Monitorear Revoke

Esta guía se basa en la inteligencia de amenazas de PhishFort, que vigila la suplantación de Revoke como parte de una colaboración de seguridad continua.

El monitoreo de PhishFort ha identificado más de 60 dominios que suplantan a Revoke, incluidas campañas coordinadas que usan cuentas falsas de investigadores de seguridad para difundir avisos de exploits inventados. Los dominios falsos siguen patrones constantes: se registran con meses de antelación y permanecen inactivos, y luego se activan durante acontecimientos que generan mucho miedo. Para ver el desglose técnico de cómo funciona esta infraestructura, consulta el análisis de PhishFort: [DeFi Phishing After a Protocol Hack: How Threat Actors Steal Smart Contract Permissions](https://phishfort.com/defi-phishing-protocol-hack-smart-contract-permissions/).

Si identificas un sitio sospechoso que afirma ser Revoke, denúncialo directamente al equipo de inteligencia de amenazas de PhishFort.

## Referencia Rápida: La Lista de Verificación Antes de Conectar

Antes de conectar tu cartera a cualquier herramienta de revocación:
- He llegado aquí mediante un marcador o escribiendo la URL directamente, no desde un resultado de búsqueda ni un enlace de redes sociales
- La URL completa de la barra de direcciones de mi navegador dice https://revoke.cash sin caracteres adicionales
- No he hecho clic en un enlace de un tuit, un mensaje de Discord o un grupo de Telegram para llegar aquí
- Si he visto un "aviso de exploit", lo he verificado a través de varias fuentes independientes
- La cuenta que envió el aviso tiene años de historial de publicaciones y coincide con el número de seguidores del investigador real

Si todas las casillas están marcadas: adelante. Si alguna no lo está: detente y verifica.

## Preguntas Frecuentes

::::faq

:::faq-item{question="¿Cómo sé si un aviso sobre Revoke.cash en Twitter es real?"}
Consulta varias fuentes independientes antes de actuar. Los exploits reales los cubren varios investigadores de seguridad al mismo tiempo. Si el aviso procede de una sola cuenta (aunque tenga un nombre conocido) e incluye un enlace directo a una interfaz de revocación, trátalo como una estafa hasta que otras fuentes creíbles confirmen el exploit.
:::

:::faq-item{question="¿Qué pasa si conecto mi cartera a un sitio falso de Revoke?"}
Una interfaz falsa de Revoke normalmente te pide que firmes una transacción que concede al contrato malicioso la autorización para transferir tus tokens. A diferencia de una transacción de revocación legítima (que elimina autorizaciones), esta transacción añade una nueva autorización maliciosa. Según el contrato, los fondos pueden ser sustraídos de inmediato o más adelante.
:::

:::faq-item{question="¿Es seguro usar Revoke.cash?"}
Sí. La herramienta oficial en https://revoke.cash es una herramienta de seguridad de DeFi legítima y de código abierto para revisar y revocar autorizaciones de tokens ERC-20. El riesgo proviene de los dominios de suplantación que replican su interfaz. Verifica la URL antes de conectar tu cartera.
:::

:::faq-item{question="¿Cómo aparecen los sitios falsos de Revoke en los resultados de búsqueda?"}
Los actores de amenazas crean contenido falso de tipo "blog informativo" alojado en plataformas de buena reputación (Vercel, GitHub Pages, GitBook) para conseguir que los motores de búsqueda lo indexen. Una vez indexado, el contenido cambia para redirigir a la interfaz maliciosa. Esto se conoce como envenenamiento de motores de búsqueda. El hábito más seguro es no llegar nunca a Revoke.cash a través de un buscador.
:::

::::
