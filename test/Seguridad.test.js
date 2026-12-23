const Entradas = artifacts.require("Entradas");

// Comprueba que la transacción falla y que lo hace por el motivo esperado.
async function debeFallar(promesa, motivo) {
  let error;
  try {
    await promesa;
  } catch (err) {
    error = err;
  }
  assert(error, "La transacción debería haber fallado");
  assert(error.message.includes(motivo), `Motivo inesperado: ${error.message}`);
}

contract("Entradas: seguridad", (accounts) => {
  const [owner, comprador, otro] = accounts;
  const eth = (n) => web3.utils.toWei(n, "ether");
  let instance;

  beforeEach(async () => {
    instance = await Entradas.new({ from: owner });
  });

  it("rechaza una compra de 0 entradas", async () => {
    await debeFallar(
      instance.comprarEntrada(0, { from: comprador }),
      "La cantidad debe ser mayor que 0"
    );
  });

  it("rechaza un pago superior al precio", async () => {
    await debeFallar(
      instance.comprarEntrada(1, { from: comprador, value: eth("1") }),
      "El importe debe ser exacto"
    );
  });

  it("permite vender el aforo completo, pero ni una entrada más", async () => {
    await instance.comprarEntrada(100, { from: comprador, value: eth("5") });
    await debeFallar(
      instance.comprarEntrada(1, { from: otro, value: eth("0.05") }),
      "No hay suficientes entradas"
    );
  });

  it("impide retirar los fondos a quien no es el owner", async () => {
    await debeFallar(
      instance.retirarFondos({ from: otro }),
      "Solo el owner puede retirar"
    );
  });

  it("el owner retira todo el saldo y queda registrado en un evento", async () => {
    await instance.comprarEntrada(2, { from: comprador, value: eth("0.1") });
    const tx = await instance.retirarFondos({ from: owner });

    assert.equal(await web3.eth.getBalance(instance.address), "0");
    const evento = tx.logs.find((l) => l.event === "FondosRetirados");
    assert(evento, "Falta el evento FondosRetirados");
    assert.equal(evento.args.cantidad.toString(), eth("0.1"));
  });
});
