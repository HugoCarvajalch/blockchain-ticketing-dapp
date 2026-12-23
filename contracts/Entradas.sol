// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Entradas {
    address public owner;
    uint public precioEntrada;
    uint public maxEntradas;
    uint public vendidas;

    mapping(address => uint) public entradasCompradas;

    event EntradaComprada(address comprador, uint cantidad);

    constructor() {
    owner = msg.sender;
    precioEntrada = 50000000000000000; // 0.05 ETH en wei
    maxEntradas = 100;
}


    function comprarEntrada(uint cantidad) public payable {
        require(vendidas + cantidad <= maxEntradas, "No hay suficientes entradas");
        require(msg.value >= cantidad * precioEntrada, "No has enviado suficiente dinero");

        entradasCompradas[msg.sender] += cantidad;
        vendidas += cantidad;

        emit EntradaComprada(msg.sender, cantidad);
    }

    function retirarFondos() public {
        require(msg.sender == owner, "Solo el owner puede retirar");
        payable(owner).transfer(address(this).balance);
    }
}
