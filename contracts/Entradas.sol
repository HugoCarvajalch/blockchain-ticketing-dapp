// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Entradas {
    // No cambian después del despliegue.
    address public immutable owner;
    uint public constant precioEntrada = 0.05 ether;
    uint public constant maxEntradas = 100;

    uint public vendidas;
    mapping(address => uint) public entradasCompradas;

    event EntradaComprada(address indexed comprador, uint cantidad);
    event FondosRetirados(address indexed owner, uint cantidad);

    constructor() {
        owner = msg.sender;
    }

    function comprarEntrada(uint cantidad) external payable {
        require(cantidad > 0, "La cantidad debe ser mayor que 0");
        require(vendidas + cantidad <= maxEntradas, "No hay suficientes entradas");

        uint total = cantidad * precioEntrada;
        require(msg.value >= total, "No has enviado suficiente dinero");
        // Sin esta comprobación, el dinero de más se quedaba en el contrato.
        require(msg.value == total, "El importe debe ser exacto");

        entradasCompradas[msg.sender] += cantidad;
        vendidas += cantidad;

        emit EntradaComprada(msg.sender, cantidad);
    }

    function retirarFondos() external {
        require(msg.sender == owner, "Solo el owner puede retirar");

        uint saldo = address(this).balance;
        // call en lugar de transfer: transfer limita el gas a 2300 y puede
        // fallar si el owner es una cartera que es un contrato.
        (bool enviado, ) = payable(owner).call{value: saldo}("");
        require(enviado, "No se pudo enviar el saldo");

        emit FondosRetirados(owner, saldo);
    }
}
