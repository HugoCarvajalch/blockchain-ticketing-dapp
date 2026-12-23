import { useEffect, useState } from "react";
import { ethers } from "ethers";
import EntradasABI from "./abi/Entradas.json";
import "react-toastify/dist/ReactToastify.css";
import { ToastContainer, toast } from "react-toastify";

// La dirección cambia en cada despliegue local, por eso se lee de web/.env
const CONTRACT_ADDRESS = import.meta.env.VITE_CONTRACT_ADDRESS;

function App() {
  const [account, setAccount] = useState(null);
  const [entradas, setEntradas] = useState(0);
  const [precio, setPrecio] = useState(0n); // en wei
  const [contract, setContract] = useState(null);
  const [loading, setLoading] = useState(false);
  const [modoOscuro, setModoOscuro] = useState(false);
  const [cantidad, setCantidad] = useState(1);
  const [maxEntradas, setMaxEntradas] = useState(0);
  const [vendidas, setVendidas] = useState(0);

  const disponibles = maxEntradas - vendidas;

  const conectarWallet = async () => {
    if (!window.ethereum) {
      toast.error("Instala MetaMask para continuar");
      return;
    }
    if (!ethers.isAddress(CONTRACT_ADDRESS)) {
      toast.error("Falta la dirección del contrato en web/.env");
      return;
    }

    setLoading(true);
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const accounts = await provider.send("eth_requestAccounts", []);
      const signer = await provider.getSigner();
      const contrato = new ethers.Contract(CONTRACT_ADDRESS, EntradasABI.abi, signer);

      setAccount(accounts[0]);
      setContract(contrato);
    } catch {
      toast.error("❌ Error al conectar con MetaMask");
    }
    setLoading(false);
  };

  const cargarDatos = async () => {
    if (!contract) return;
    setLoading(true);
    try {
      const entradasCompradas = await contract.entradasCompradas(account);
      const precioEntrada = await contract.precioEntrada();
      const max = await contract.maxEntradas();
      const vendidasNow = await contract.vendidas();

      setEntradas(entradasCompradas.toString());
      setPrecio(precioEntrada);
      setMaxEntradas(Number(max));
      setVendidas(Number(vendidasNow));
    } catch {
      toast.error("Error cargando datos del contrato");
    }
    setLoading(false);
  };

  const comprar = async () => {
    if (!contract) return;

    // Ayuda al usuario, pero la validación que cuenta es la del contrato.
    if (!Number.isInteger(cantidad) || cantidad < 1 || cantidad > disponibles) {
      toast.warn("❗ Cantidad no válida o sin suficientes entradas disponibles");
      return;
    }

    setLoading(true);
    try {
      const tx = await contract.comprarEntrada(cantidad, {
        // Precio leído del contrato y calculado con enteros, sin decimales.
        value: precio * BigInt(cantidad),
      });
      await tx.wait();
      toast.success(`✅ Compraste ${cantidad} entrada(s)`);
      setCantidad(1);
      cargarDatos();
    } catch {
      toast.error("❌ No se pudo completar la compra");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (contract && account) cargarDatos();
  }, [contract, account]);

  return (
    <div className={`${modoOscuro ? "bg-dark text-white" : "bg-light text-dark"} min-vh-100`} style={{ transition: "0.4s" }}>
      <nav className={`navbar navbar-expand-lg ${modoOscuro ? "navbar-dark bg-dark" : "navbar-dark bg-primary"}`}>
        <div className="container">
          <a className="navbar-brand d-flex align-items-center" href="#">
            <span className="fw-bold">🎫 Entradas CD Ejemplo</span>
          </a>
          <button onClick={() => setModoOscuro(!modoOscuro)} className="btn btn-outline-light">
            {modoOscuro ? "Modo Claro" : "Modo Oscuro"}
          </button>
        </div>
      </nav>

      {/* Banner */}
      <div style={{
        background: "linear-gradient(120deg, #1f3a5f, #2f6f8f)",
        height: "200px",
      }} className="d-flex align-items-center justify-content-center text-white">
        <h1>Venta de entradas (demo)</h1>
      </div>

      <div className="container py-5 text-center">
        {!account ? (
          loading ? (
            <div className="spinner-border text-primary" role="status">
              <span className="visually-hidden">Cargando...</span>
            </div>
          ) : (
            <button onClick={conectarWallet} className="btn btn-primary">
              Conectar MetaMask
            </button>
          )
        ) : (
          <div className="card mx-auto shadow" style={{ maxWidth: "500px" }}>
            <div className="card-body">
              <h5 className="card-title mb-3">👤 Cuenta conectada</h5>
              <p className="text-muted small">{account}</p>
              <hr />
              <p className="fs-5">🎫 <strong>Entradas compradas:</strong> {entradas}</p>
              <p className="fs-5">📦 <strong>Entradas disponibles:</strong> {disponibles}</p>
              <p className="fs-5">💰 <strong>Precio por entrada:</strong> {ethers.formatEther(precio)} ETH</p>

              <div className="d-flex justify-content-center align-items-center gap-2 my-3">
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => setCantidad(Math.max(1, cantidad - 1))}
                >-</button>
                <input
                  type="number"
                  min="1"
                  max={disponibles}
                  value={cantidad}
                  onChange={(e) => setCantidad(Number(e.target.value))}
                  className="form-control text-center"
                  style={{ width: "70px" }}
                />
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => setCantidad(Math.min(disponibles, cantidad + 1))}
                >+</button>
              </div>

              <button onClick={comprar} className="btn btn-success mt-2 px-4" disabled={loading}>
                {loading ? "Procesando..." : `Comprar ${cantidad} entrada(s)`}
              </button>
            </div>
          </div>
        )}
      </div>

      <ToastContainer position="bottom-right" autoClose={3000} theme={modoOscuro ? "dark" : "light"} />
    </div>
  );
}

export default App;

