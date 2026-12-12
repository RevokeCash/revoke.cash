---
title: 'Actualización Mensual: Julio de 2023'
description: A principios de julio descubrimos una nueva estafa muy astuta que intenta aprovecharse de los usuarios de Revoke.cash y de otras herramientas de gestión de autorizaciones, como BscScan. Nos aseguramos de que los usuarios de Revoke estuvieran a salvo e informamos a la comunidad sobre esta nueva estafa.
date: 2023-07-31
author: Rosco Kalis
---

# Actualización Mensual: Julio de 2023

A principios de julio descubrimos una nueva estafa muy astuta que intenta aprovecharse de los usuarios de Revoke.cash y de otras herramientas de gestión de autorizaciones, como BscScan. Dedicamos un tiempo a asegurarnos de que los usuarios de Revoke estuvieran a salvo y a informar a la comunidad sobre esta nueva estafa. Después de asegurarnos de que todo el mundo estaba a salvo, nos fuimos de vacaciones a Italia, algo que nos vino muy bien. Sigue leyendo para saber más sobre lo que hemos estado haciendo en julio.

## Nueva Estafa: Autorizaciones Falsas

Los estafadores siempre buscan formas de engañarte para que les des tu dinero. Y en julio descubrimos una nueva estafa que intenta aprovecharse de los usuarios de Revoke.cash y de otras herramientas de gestión de autorizaciones, como BscScan. En esta estafa, unos actores maliciosos creaban _tokens de spam_ que se parecen a tokens populares como USDC o WBNB.

Estos tokens falsos están programados para venir con alguna autorización de aspecto arriesgado, pero cuando intentas revocarla, la transacción tiene un coste de gas muy alto porque está programada para acuñar un montón de los llamados "gas tokens". Estos gas tokens básicamente convierten las tarifas de transacción en un token, que luego se puede vender en el mercado para obtener un beneficio.

::img{src="/assets/images/blog/2023/monthly-update-july/gas-fee-check.png" alt="Gas Fee Check" width="793" height="446"}

Este tipo de estafa es especialmente preocupante, porque las víctimas podrían estar usando los sitios web oficiales de las herramientas de gestión de autorizaciones y aun así ser estafadas. Por suerte, nuestros filtros de spam ya existentes pudieron detectar el 99 % de estos tokens falsos, pero aun así queríamos asegurarnos de que nuestros usuarios estuvieran 100 % a salvo. Por eso hemos añadido comprobaciones al sitio web para que no puedas revocar autorizaciones cuando las tarifas de transacción sean desproporcionadamente altas.

Que nosotros sepamos, ningún usuario de Revoke.cash se ha visto afectado por esta estafa. Y gracias a las medidas adicionales que hemos tomado, confiamos en que nuestros usuarios también estarán a salvo de esta estafa en el futuro. Otras herramientas de gestión de autorizaciones de tokens pueden seguir siendo vulnerables a esta estafa, así que ten cuidado al usar otras herramientas.

## El Equipo de Revoke.cash en Italia

Después de asegurarnos de que todo el mundo estaba a salvo de la estafa de las autorizaciones falsas, nos fuimos de vacaciones a Italia, algo que nos vino muy bien. Pasamos dos semanas en Cerdeña, donde, junto con algunos de nuestros amigos del mundo cripto, alquilamos un airbnb y disfrutamos de las preciosas playas y de la deliciosa comida.

::img{src="/assets/images/blog/2023/monthly-update-july/italy.jpg" alt="Italy" width="1600" height="900"}

## Correcciones y Mejoras

Además de estos cambios más grandes, también hacemos constantemente pequeñas actualizaciones que mejoran la experiencia general de uso de Revoke.cash y mantienen el sitio web en funcionamiento. Este mes hemos ampliado nuestras etiquetas de direcciones, hemos mejorado la página de Preguntas Frecuentes y hemos hecho algunos cambios en nuestra página de gestión de firmas.

::img{src="/assets/images/blog/2023/monthly-update-july/exploit-indicators.jpg" alt="Exploit Indicators" width="1283" height="721"}

Para que sea más fácil ver si te afectan los exploits, también hemos añadido indicadores de advertencia al panel principal de autorizaciones, que te avisan de cualquier contrato que haya sufrido un exploit y que puedas haber autorizado. Además, hemos añadido imágenes dinámicas de vista previa para redes sociales en los exploits, para que puedas compartir fácilmente la información sobre un exploit en redes sociales.

## Nuevos Exploits

Este mes hubo dos grandes exploits de contratos inteligentes en los que los fondos autorizados pueden estar en riesgo. El fondo cripto CivFund sufrió un exploit de cerca de 200.000 dólares, que vació los fondos autorizados de sus usuarios. Pero este hackeo más pequeño quedó eclipsado por el exploit mucho mayor del popular puente entre cadenas Multichain (antes conocido como AnySwap). Este exploit causó pérdidas de más de 100 millones de dólares. Y aunque no se robaron fondos autorizados, parece que las claves de administración del puente de Multichain se vieron comprometidas, lo que significa que los fondos autorizados pueden estar en riesgo. Puedes comprobar si te afectan estos exploits a continuación:

- [Hackeo de CivFund](/exploits/civfund)
- [Hackeo de Multichain](/exploits/multichain-2023)

## Nuevas Redes Compatibles

Aunque ya admitimos más de 40 redes blockchain diferentes, siempre buscamos añadir más. Y en julio añadimos compatibilidad con 3 redes nuevas.

Nuevas redes principales:

- [Base](/token-approval-checker/base)
- [Linea](/token-approval-checker/linea)
- [Dogechain](/token-approval-checker/dogechain)

Nuevas redes de prueba:

- [ZetaChain Testnet](/token-approval-checker/zetachain-testnet)
- Taiko Alpha
