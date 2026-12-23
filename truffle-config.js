module.exports = {
  // Sin redes públicas: el proyecto solo se ejecuta en la red local de Truffle.
  networks: {},
  compilers: {
    // Compilador instalado con npm, para usar siempre la misma versión.
    solc: { version: require.resolve("solc") },
  },
};
