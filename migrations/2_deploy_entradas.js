const Entradas = artifacts.require("Entradas");

module.exports = async function (deployer) {
  await deployer.deploy(Entradas);
};
