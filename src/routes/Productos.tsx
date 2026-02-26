import { useEffect, useState } from "react";

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: string;
  stock: number;
}

function Productos() {
  const [productos, setProductos] = useState<Producto[]>([]);
  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: ""
  });

  const obtenerProductos = () => {
    fetch("http://127.0.0.1:8000/api/productos")
      .then(res => res.json())
      .then(data => setProductos(data));
  };

  useEffect(() => {
    obtenerProductos();
  }, []);

  const crearProducto = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("http://127.0.0.1:8000/api/productos", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });
    setForm({ nombre: "", descripcion: "", precio: "", stock: "" });
    obtenerProductos();
  };

  const eliminarProducto = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este producto?")) {
      await fetch(`http://127.0.0.1:8000/api/productos/${id}`, {
        method: "DELETE"
      });
      obtenerProductos();
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Gestión de Productos</h1>
      </header>

      <section style={styles.card}>
        <h2 style={styles.cardTitle}>Agregar Nuevo Producto</h2>
        <form onSubmit={crearProducto} style={styles.form}>
          <div style={styles.inputGroup}>
            <input
              style={styles.input}
              placeholder="Nombre del producto"
              value={form.nombre}
              onChange={e => setForm({ ...form, nombre: e.target.value })}
            />
            <input
              style={styles.input}
              placeholder="Descripción"
              value={form.descripcion}
              onChange={e => setForm({ ...form, descripcion: e.target.value })}
            />
          </div>
          <div style={styles.inputGroup}>
            <input
              style={styles.input}
              placeholder="Precio"
              type="number"
              value={form.precio}
              onChange={e => setForm({ ...form, precio: e.target.value })}
            />
            <input
              style={styles.input}
              placeholder="Stock disponible"
              type="number"
              value={form.stock}
              onChange={e => setForm({ ...form, stock: e.target.value })}
            />
          </div>
          <button type="submit" style={styles.buttonAdd}>
            + Añadir
          </button>
        </form>
      </section>

      <section style={styles.card}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeader}>
              <th style={styles.th}>Producto</th>
              <th style={styles.th}>Descripción</th>
              <th style={styles.th}>Precio</th>
              <th style={styles.th}>Stock</th>
              <th style={styles.th}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {productos.map(producto => (
              <tr key={producto.id} style={styles.tr}>
                <td style={styles.td}><strong>{producto.nombre}</strong></td>
                <td style={styles.td}>{producto.descripcion}</td>
                <td style={styles.td}>${producto.precio}</td>
                <td style={styles.td}>
                  <span style={producto.stock < 5 ? styles.lowStock : styles.inStock}>
                    {producto.stock} uds
                  </span>
                </td>
                <td style={styles.td}>
                  <button 
                    onClick={() => eliminarProducto(producto.id)} 
                    style={styles.buttonDelete}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}



const styles = {
  container: {
    maxWidth: "1000px",
    margin: "0 auto",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', sans-serif",
    backgroundColor: "#f8f9fa",
  },
  header: {
    marginBottom: "40px",
  },
  title: {
    color: "#2c3e50",
    margin: "0",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "25px"
  },
  cardTitle: {
    marginTop: "0",
    color: "#34495e",
    marginBottom: "20px",
  },
  form: {
    display: "flex",
    flexDirection: "column" as const,
  },
  inputGroup: {
  },
  input: {
    flex: 1,
    padding: "12px 15px",
    borderRadius: "8px",
  },
  buttonAdd: {
    padding: "12px",
    backgroundColor: "#27ae60",
    color: "white",
    borderRadius: "8px",
  },
  table: {
    width: "100%",
  },
  tableHeader: {
  },
  th: {
    padding: "15px",
    color: "#718096",
  },
  tr: {
  },
  td: {
    padding: "15px",
    color: "#2d3748",
  },
  buttonDelete: {
    padding: "6px 12px",
    backgroundColor: "#fff",
    color: "#e74c3c",
    border: "1px solid #e74c3c",
    borderRadius: "6px",
  },
  lowStock: {
    backgroundColor: "#fff5f5",
    color: "#c53030",
    padding: "4px 8px",
    borderRadius: "4px",
  },
  inStock: {
    backgroundColor: "#f0fff4",
    color: "#2f855a",
    padding: "4px 8px",
    borderRadius: "4px",
  }
};

export default Productos;