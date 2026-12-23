# Decisiones de seguridad

## Fallos corregidos

| Fallo en la versión original | Riesgo | Cambio | Prueba |
|---|---|---|---|
| Aceptaba más dinero del precio y no devolvía la diferencia | El comprador perdía dinero | Se exige el importe exacto | `rechaza un pago superior al precio` |
| Permitía comprar 0 entradas | Registros de compras falsas en los eventos | Se exige una cantidad mayor que 0 | `rechaza una compra de 0 entradas` |
| La retirada de fondos no dejaba registro propio | Más difícil de auditar | Evento `FondosRetirados` | `el owner retira todo el saldo...` |
| Usaba `transfer`, que limita el gas a 2300 | La retirada podía fallar si el owner era un contrato | `call`, comprobando el resultado | `el owner retira todo el saldo...` |
| La web calculaba el precio con decimales (`0.05 * cantidad`) | Importes con pequeños errores de redondeo | Cálculo con enteros y precio leído del contrato | Compra de 3 entradas en el navegador |

## Controles que ya tenía

| Control | Motivo | Prueba |
|---|---|---|
| Solo el owner retira fondos | Evitar que otra cuenta vacíe el contrato | `impide retirar los fondos a quien no es el owner` |
| Límite de aforo en el contrato | No vender más entradas de las que hay | `permite vender el aforo completo...` |
| Validación en el contrato, no solo en la web | Cualquiera puede llamar al contrato sin pasar por la web | Todas las pruebas del contrato |

## Riesgos pendientes

- **Acaparamiento:** una cuenta puede comprar las 100 entradas. Un límite por cuenta ayuda, pero se evita usando varias cuentas.
- **Reventa y validación:** el contrato guarda cuántas entradas tiene cada cuenta, no entradas únicas. No permite transferirlas ni comprobarlas en la puerta. Una opción es ERC-721.
- **Devoluciones:** no hay forma de cancelar una compra.
- **Clave del owner:** si se pierde, los fondos quedan bloqueados; si la roban, el ladrón puede retirarlos. Una cartera multifirma reduce el riesgo.
- **Privacidad:** en una red pública, cualquiera vería las compras de cada dirección.
- **Herramientas:** Truffle ya no tiene mantenimiento. El siguiente paso sería pasar a Hardhat o Foundry.

El contrato no ha pasado una auditoría profesional.
