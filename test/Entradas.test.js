const Entradas = artifacts.require("Entradas");

contract("Entradas", (accounts) => {
  const comprador = accounts[1];
  const precioEntrada = web3.utils.toWei("0.05", "ether");

  let instance;

  beforeEach(async () => {
    instance = await Entradas.new();
  });

  it("debería desplegar el contrato correctamente", async () => {
    assert(instance.address !== "");
  });

  it("debería tener el precio correcto", async () => {
    const precio = await instance.precioEntrada();
    assert.equal(precio.toString(), precioEntrada);
  });

  it("debería permitir comprar entradas", async () => {
    await instance.comprarEntrada(2, {
      from: comprador,
      value: web3.utils.toWei("0.1", "ether")
    });

    const entradas = await instance.entradasCompradas(comprador);
    assert.equal(entradas.toString(), "2");
  });

  it("no debería permitir comprar sin suficiente ETH", async () => {
    try {
      await instance.comprarEntrada(1, {
        from: comprador,
        value: web3.utils.toWei("0.01", "ether")
      });
      assert.fail("La compra no debería ser válida");
    } catch (err) {
      assert(err.message.includes("No has enviado suficiente dinero"));
    }
  });
});
