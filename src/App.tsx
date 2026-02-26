import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";

import Productos from "./routes/Productos";
import Clientes from "./routes/Clientes";
import Inventario from "./routes/Inventario";
import Pedidos from "./routes/Pedidos";

function Home() {
  return (
    <div className="container">
      <h1>Bienvenido al Sistema de Gestión</h1>

      <div className="buttons">
        <Link to="/productos"><button>Productos</button></Link>
        <Link to="/clientes"><button>Clientes</button></Link>
        <Link to="/inventario"><button>Inventario</button></Link>
        <Link to="/pedidos"><button>Pedidos</button></Link>
      </div>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/productos" element={<Productos />} />
        <Route path="/clientes" element={<Clientes />} />
        <Route path="/inventario" element={<Inventario />} />
        <Route path="/pedidos" element={<Pedidos />} />
      </Routes>
    </Router>
  );
}

export default App;