# Venta de entradas con blockchain

Aplicación web para comprar entradas de un club ficticio con MetaMask. La venta la controla un contrato inteligente en Solidity: precio, aforo y número de entradas de cada cuenta.

Es un proyecto educativo. Funciona en una **red local**, no en una red pública, y no debe usarse con dinero real.

![Compra de tres entradas en la red local](evidence/compra-red-local.png)

*Captura hecha con una cuenta de prueba y MetaMask simulado.*

## Qué hace

- Conecta la web con MetaMask.
- Lee del contrato el precio, las entradas disponibles y las que ya tiene la cuenta.
- Compra una o varias entradas pagando en ETH de prueba.
- Rechaza compras sin pago exacto o por encima del aforo (100 entradas).
- Solo la cuenta que desplegó el contrato puede retirar los fondos.

## Tecnologías

| Parte | Herramientas |
|---|---|
| Contrato | Solidity 0.8.21, Truffle |
| Web | React, Vite, Ethers.js, Bootstrap |
| Cartera | MetaMask |

## Cómo ejecutarlo

Necesitas Node.js y MetaMask. Usa en MetaMask **solo cuentas de prueba**.

```bash
npm install
npm test            # 9 pruebas
npm run develop     # abre la red local en http://127.0.0.1:9545
```

En la consola de Truffle, escribe `migrate` y copia la dirección que aparece en `contract address`.

En otra terminal:

```bash
cd web
npm install
cp .env.example .env    # pega la dirección en VITE_CONTRACT_ADDRESS
npm run dev
```

En MetaMask, añade la red `http://127.0.0.1:9545` con el identificador de cadena `1337` e importa una de las cuentas de prueba que muestra Truffle. Son solo para pruebas: no las uses nunca en una red real.

## Seguridad

El contrato original tenía varios fallos, ya corregidos. El más importante: si alguien enviaba más dinero del necesario, la diferencia se quedaba en el contrato.

El detalle, con la prueba de cada control y los riesgos pendientes, está en [docs/security-decisions.md](docs/security-decisions.md).

## Pruebas

| Prueba | Contrato original | Contrato actual |
|---|:-:|:-:|
| Despliegue, precio, compra válida y pago insuficiente (4) | ✅ | ✅ |
| Rechaza comprar 0 entradas | ❌ | ✅ |
| Rechaza un pago superior al precio | ❌ | ✅ |
| No vende por encima del aforo | ✅ | ✅ |
| Solo el owner retira fondos | ✅ | ✅ |
| La retirada queda registrada en un evento | ❌ | ✅ |

Puedes comparar las dos versiones del contrato en el historial de commits.

## Documentación

- [Decisiones de seguridad](docs/security-decisions.md)
- [Informe técnico](docs/technical-report.md)
- [Plan de negocio](docs/business-plan.md): ejercicio académico

## Origen

- **Versión original (abril de 2025):** proyecto del HND en Ciberseguridad.
- **Revisión (diciembre de 2026):** correcciones del contrato, pruebas de seguridad, ajustes de la web y documentación.

## Conclusiones

- **Validar en la web no basta.** Cualquiera puede llamar al contrato directamente, así que las reglas importantes tienen que estar en el contrato.
- **Que funcione no significa que sea seguro.** Las cuatro pruebas originales pasaban, pero ninguna comprobaba qué ocurría al pagar de más.
- **Un contrato desplegado no se corrige como una web.** Por eso conviene probar los casos raros antes de desplegarlo.
