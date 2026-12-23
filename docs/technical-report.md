# Informe técnico

Resumen técnico del proyecto original (2025), adaptado para publicarlo.

## Objetivo

Crear un prototipo de venta de entradas en el que las reglas de la venta (precio, aforo y pago) estén en un contrato inteligente y cualquiera pueda comprobarlas.

## Cómo funciona

1. El usuario conecta su cartera de MetaMask con la web.
2. La web lee del contrato el precio, el aforo y las entradas vendidas.
3. El usuario elige una cantidad y firma la compra en MetaMask.
4. El contrato comprueba el pago y el aforo, y registra la compra.
5. La web muestra el resultado y actualiza los datos.

## Desarrollo por iteraciones

1. Contrato inteligente y sus pruebas.
2. Web conectada con MetaMask.
3. Selector de cantidad, avisos, validaciones y modo oscuro.
4. Diseño adaptable con Bootstrap.

## Pruebas de la versión original

| Prueba | Tipo | Resultado |
|---|---|:-:|
| Despliegue del contrato | Automática (Truffle) | ✅ |
| Precio de 0,05 ETH por entrada | Automática (Truffle) | ✅ |
| Compra válida: se actualiza la cantidad | Automática (Truffle) | ✅ |
| Compra con pago insuficiente: se rechaza | Automática (Truffle) | ✅ |
| Conexión con MetaMask | Manual | ✅ |
| Selector y límite de entradas | Manual | ✅ |
| Diferentes tamaños de pantalla | Manual | ✅ |

Las pruebas de seguridad añadidas después están en [security-decisions.md](security-decisions.md).

## Mejoras futuras

- Entradas únicas como NFT (ERC-721).
- Validación con código QR en la puerta.
- Historial de compras del usuario.
- Panel de administración para el organizador.
