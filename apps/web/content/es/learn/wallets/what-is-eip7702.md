---
title: ¿Qué es EIP7702?
description: EIP7702 es un estándar para añadir funcionalidad de contratos inteligentes a una cartera. Se puede usar para habilitar cosas como las transacciones por lotes y más.
date: 2025-09-15
---

# ¿Qué es EIP7702?

En el ecosistema de Ethereum siempre ha existido una división entre las carteras de usuario "normales" (también conocidas como "Externally Owned Accounts" o EOA) y los contratos inteligentes. Las EOA son carteras sencillas controladas por una única clave privada, mientras que los contratos inteligentes están controlados por el código del contrato.

El código de un contrato inteligente puede contener todo tipo de funcionalidades, desde simples transferencias de tokens hasta interacciones complejas con otros contratos inteligentes. En el pasado ha habido intentos de llevar la funcionalidad de los contratos inteligentes a los usuarios normales, lo que permite funcionalidades más complejas.

::img{src="/assets/images/learn/wallets/what-is-eip7702/safe-wallet.jpg" alt="Safe Wallet" width="1200" height="660"}

Un ejemplo de ello es [Safe](https://safe.global/), que usa un contrato inteligente para crear carteras que pueden estar controladas por varios propietarios. Otros proyectos como [Ambire](https://ambire.com/) también usaron contratos inteligentes para crear carteras con funcionalidades más complejas.

Pero pasarse a estas carteras siempre ha sido un proceso complejo, y las EOA existentes no podían usar esta funcionalidad. Ahí es donde entra EIP7702. EIP7702 es un estándar que permite que las EOA normales usen la misma funcionalidad que los contratos inteligentes, estableciendo un contrato inteligente "delegado" que puede actuar en su nombre.

## Las Ventajas de EIP7702

EIP7702 permite que las EOA usen la misma funcionalidad que los contratos inteligentes. Ahora mismo, esto se usa sobre todo para agrupar transacciones por lotes, por ejemplo para combinar autorizaciones de tokens + intercambios de tokens en una sola transacción en Uniswap, o para revocar decenas de autorizaciones de tokens en una sola transacción en Revoke.cash.

::img{src="/assets/images/learn/wallets/what-is-eip7702/approve-and-swap.jpg" alt="EIP7702 Approve + Swap" width="1200" height="800"}

En el futuro, es probable que estas carteras incluyan funciones aún más interesantes, como transacciones programadas o acciones automatizadas. Esto convierte a EIP7702 en una herramienta muy potente para los usuarios, sobre todo en las hot wallets que se usan para la actividad del día a día.

## Los Riesgos de EIP7702

Aunque las ventajas de EIP7702 superan a los riesgos, sigue habiendo algunos riesgos que hay que tener en cuenta. Los principales son dos: el riesgo de los contratos inteligentes y el riesgo de phishing.

### Riesgo de los Contratos Inteligentes

Las EOA normales existen desde hace mucho tiempo y, aunque su funcionalidad es limitada, sabemos con certeza que se comportan de forma predecible. Cuando añadimos un contrato inteligente a la ecuación, introducimos una nueva capa de complejidad. Las grandes carteras como MetaMask cuentan con auditorías de seguridad y pruebas rigurosas para garantizar que el contrato inteligente es seguro de usar, pero puede que las carteras más pequeñas no tengan el mismo nivel de seguridad.

E incluso si el contrato inteligente es seguro de usar, toda complejidad añadida puede ser un riesgo adicional, sobre todo cuando se manejan grandes cantidades de activos.

### Riesgo de Phishing

Las EOA normales están limitadas en lo que pueden hacer. Cuando intentas ser productivo, eso es un factor limitante. Pero estar limitado en lo que puedes hacer sí ofrece cierto nivel de protección frente a los ataques de phishing. Si visitas un sitio web de phishing, a menudo los estafadores solo pueden engañarte para que envíes un solo activo a la vez.

::img{src="/assets/images/learn/wallets/what-is-eip7702/eip7702-phishing.jpg" alt="Phishing Risk" width="1200" height="700"}

Con las transacciones por lotes de EIP7702, ahora puedes enviar varios activos a la vez. Esto significa que, si visitas un sitio web de phishing, los estafadores pueden engañarte para que envíes varios activos a la vez. Así que, antes de que te des cuenta, puede que ya hayas enviado todos tus activos a un contrato inteligente malicioso. Al usar EIP7702 es todavía más importante revisar bien lo que estás aprobando.

### Otros Riesgos

En otros sitios web puede que leas historias de terror sobre el uso de EIP7702 para vaciar carteras por completo y poner a trabajar un llamado sweeper bot que roba todos los activos en cuanto se envían a tu cartera.

::img{src="/assets/images/learn/wallets/what-is-eip7702/scam-delegate.jpg" alt="Scam Delegate" width="1200" height="600"}

Aunque es cierto que EIP7702 se puede usar para facilitar esto, *solo* es posible si tu frase semilla está comprometida. Y si tu frase semilla está comprometida, ya has perdido toda tu cartera, así que, para empezar, EIP7702 no es la causa de la pérdida.

## Activar las Delegaciones EIP7702

Hemos hablado de las ventajas y los riesgos de EIP7702. Aunque las ventajas superan a los riesgos, lo prudente es activar EIP7702 solo en las hot wallets que usas para la actividad del día a día. En las cold wallets que usas para el almacenamiento a largo plazo, es mejor no complicarse y usar una EOA normal.

::img{src="/assets/images/learn/wallets/what-is-eip7702/enable-eip7702.jpg" alt="Enable EIP7702" width="1200" height="720"}

Las carteras te pedirán automáticamente que actives EIP7702 cuando uses una dapp que admita transacciones por lotes, como la revocación por lotes en Revoke.cash. Así que no tienes que hacer nada manualmente en la configuración de tu cartera, solo tienes que aprobar la delegación cuando uses la dapp.

## Revocar las Delegaciones EIP7702

En Revoke.cash puedes inspeccionar todas tus delegaciones EIP7702 en la pestaña *Delegaciones* de la página de tu cuenta. Sin embargo, no puedes revocarlas desde ahí. La mayoría de las carteras no permiten que las dapps externas (como Revoke.cash) activen o revoquen delegaciones EIP7702, lo que significa que tienes que revocarlas dentro de la aplicación de tu cartera.

::img{src="/assets/images/learn/wallets/what-is-eip7702/revoke-eip7702.jpg" alt="Revoke EIP7702" width="1000" height="432"}

## Conclusión

EIP7702 es una herramienta potente que añade mucha funcionalidad a tu cartera. Pero es importante recordar que también introduce algunos riesgos, sobre todo cuando se manejan grandes cantidades de activos. Así que, si eres un usuario activo de DeFi, EIP7702 puede ahorrarte tiempo y gas. Si mantienes tus activos a largo plazo, quédate con la simplicidad de una EOA.
