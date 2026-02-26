import { useEffect, useState } from "react";

interface Cliente {
  id: number;
  nombre: string;
}

interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
}

interface PedidoProducto {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
}

function Pedidos() {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [productos, setProductos] = useState<Producto[]>([]);
  const [pedidoProductos, setPedidoProductos] = useState<PedidoProducto[]>([]);
  const [clienteId, setClienteId] = useState<number | "">("");

  const obtenerClientes = () => {
    fetch("http://127.0.0.1:8000/api/clientes")
      .then(res => res.json())
      .then(data => setClientes(data));
  };

  const obtenerProductos = () => {
    fetch("http://127.0.0.1:8000/api/productos")
      .then(res => res.json())
      .then(data => setProductos(data));
  };

  useEffect(() => {
    obtenerClientes();
    obtenerProductos();
  }, []);

  const agregarProducto = (producto: Producto) => {
    const existente = pedidoProductos.find(p => p.id === producto.id);
    if (existente) {
      setPedidoProductos(pedidoProductos.map(p =>
        p.id === producto.id ? { ...p, cantidad: p.cantidad + 1 } : p
      ));
    } else {
      setPedidoProductos([...pedidoProductos, { ...producto, cantidad: 1 }]);
    }
  };

  const cambiarCantidad = (id: number, cantidad: number) => {
    setPedidoProductos(pedidoProductos.map(p =>
      p.id === id ? { ...p, cantidad } : p
    ));
  };

  const eliminarProducto = (id: number) => {
    setPedidoProductos(pedidoProductos.filter(p => p.id !== id));
  };

  const total = pedidoProductos.reduce((acc, p) => acc + p.precio * p.cantidad, 0);

  const crearPedido = async () => {
    if (!clienteId) return alert("Selecciona un cliente");
    if (pedidoProductos.length === 0) return alert("Agrega al menos un producto");

    const body = {
      cliente_id: clienteId,
      productos: pedidoProductos.map(p => ({ id: p.id, cantidad: p.cantidad }))
    };

    try {
      const res = await fetch("http://127.0.0.1:8000/api/pedidos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(body)
      });

      if (!res.ok) {
        const errorData = await res.json();
        alert("Error: " + JSON.stringify(errorData));
        return;
      }

      alert("Pedido creado correctamente");
      setClienteId("");
      setPedidoProductos([]);
      obtenerProductos(); 
    } catch (error) {
      console.error(error);
      alert("Error al conectar con el servidor");
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Gestión de Pedidos</h1>
      </header>

      <section style={styles.card}>
        <h2 style={styles.cardTitle}>Seleccionar Cliente</h2>
        <select
          value={clienteId}
          onChange={e => setClienteId(Number(e.target.value))}
          style={styles.select}
        >
          <option value="">-- Selecciona un cliente --</option>
          {clientes.map(c => (
            <option key={c.id} value={c.id}>{c.nombre}</option>
          ))}
        </select>
      </section>

      <section style={styles.card}>
        <h2 style={styles.cardTitle}>Agregar Productos</h2>
        <table style={styles.table}>
          <thead>
              <th style={styles.th}>Producto</th>
              <th style={styles.th}>Precio</th>
              <th style={styles.th}>Stock</th>
              <th style={styles.th}>Cantidad</th>
              <th style={styles.th}>Acciones</th>
          </thead>
          <tbody>
            {productos.map(producto => (
              <tr key={producto.id}>
                <td style={styles.td}>{producto.nombre}</td>
                <td style={styles.td}>${producto.precio}</td>
                <td style={styles.td}>{producto.stock}</td>
                <td style={styles.td}>
                  <input
                    type="number"
                    min={1}
                    max={producto.stock}
                    value={(pedidoProductos.find(p => p.id === producto.id)?.cantidad) || ""}
                    onChange={e => cambiarCantidad(producto.id, Number(e.target.value))}
                    style={styles.inputSmall}
                  />
                </td>
                <td style={styles.td}>
                  <button onClick={() => agregarProducto(producto)} style={styles.buttonAdd}>
                    + Añadir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section style={styles.card}>
        <h2 style={styles.cardTitle}>Resumen del Pedido</h2>
        {pedidoProductos.length === 0 ? <p>No hay productos agregados</p> : (
          <table style={styles.table}>
            <thead>
                <th style={styles.th}>Producto</th>
                <th style={styles.th}>Cantidad</th>
                <th style={styles.th}>Subtotal</th>
                <th style={styles.th}>Acciones</th>
            </thead>
            <tbody>
              {pedidoProductos.map(p => (
                <tr key={p.id}>
                  <td style={styles.td}>{p.nombre}</td>
                  <td style={styles.td}>{p.cantidad}</td>
                  <td style={styles.td}>${p.precio * p.cantidad}</td>
                  <td style={styles.td}>
                    <button onClick={() => eliminarProducto(p.id)} style={styles.buttonDelete}>
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <h3>Total: ${total}</h3>
        <button onClick={crearPedido} style={styles.buttonAdd}>Crear Pedido</button>
      </section>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "40px 20px",
    backgroundColor: "#f8f9fa",
  },
  header: {
    textAlign: "center" as const,
    marginBottom: "40px",
  },
  title: {
    color: "#2c3e50",
    margin: 0,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "25px",
    marginBottom: "30px",
  },
  cardTitle: {
    marginTop: 0,
    color: "#34495e",
    marginBottom: "20px",
  },
  table: {
    width: "100%",
  },
  th: {
    padding: "15px",
    color: "#718096",
    fontWeight: 600,
  },
  td: {
    padding: "15px",
    color: "#2d3748",
  },
  inputSmall: {
    width: "60px",
    padding: "6px",
    borderRadius: "6px",
  },
  select: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
  },
  buttonAdd: {
    padding: "6px 12px",
    backgroundColor: "#27ae60",
    color: "#fff",
    border: "none",
  },
  buttonDelete: {
    padding: "6px 12px",
    backgroundColor: "#fff",
    color: "#e74c3c",
    borderRadius: "6px",
  },
};

export default Pedidos;