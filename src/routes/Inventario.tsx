import { useEffect, useState } from "react";

interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: string;
  stock: number;
}

function Inventario() {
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
    try {
      const res = await fetch("http://127.0.0.1:8000/api/productos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      if (!res.ok) {
        const errorData = await res.json();
        alert("Error al crear producto: " + JSON.stringify(errorData));
        return;
      }

      setForm({ nombre: "", descripcion: "", precio: "", stock: "" });
      obtenerProductos();
    } catch (error) {
      console.error("Error de red:", error);
      alert("Hubo un error al conectar con el servidor.");
    }
  };

  const eliminarProducto = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este producto?")) {
      await fetch(`http://127.0.0.1:8000/api/productos/${id}`, { method: "DELETE" });
      obtenerProductos();
    }
  };

  const actualizarStock = async (id: number, nuevoStock: number) => {
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/productos/${id}/ajustar-stock`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nuevo_stock: nuevoStock })
      });

      if (!res.ok) {
        const errorData = await res.json();
        alert("Error al actualizar stock: " + JSON.stringify(errorData));
        return;
      }

      obtenerProductos();
    } catch (error) {
      console.error("Error al actualizar stock:", error);
      alert("No se pudo actualizar el stock.");
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Inventario</h1>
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
          <button type="submit" style={styles.buttonAdd}>+ Añadir</button>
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
                  <div style={{ marginTop: "5px" }}>
                    <button style={styles.buttonStock} onClick={() => actualizarStock(producto.id, producto.stock + 1)}>+</button>
                    <button style={styles.buttonStock} onClick={() => actualizarStock(producto.id, Math.max(producto.stock - 1, 0))}>-</button>
                  </div>
                </td>
                <td style={styles.td}>
                  <button onClick={() => eliminarProducto(producto.id)} style={styles.buttonDelete}>Eliminar</button>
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
    fontFamily: "'Segoe UI', Roboto, sans-serif",
    backgroundColor: "#f8f9fa",
    minHeight: "100vh",
  },
  header: {
    textAlign: "center" as const,
    marginBottom: "40px",
  },
  title: {
    color: "#2c3e50",
    fontSize: "2.5rem",
    margin: "0",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: "12px",
    padding: "25px",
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
    display: "flex",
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
    border: "none",
  },
  table: {
    width: "100%",
  },
  tableHeader: {
    borderBottom: "2px solid #edf2f7",
  },
  th: {
    padding: "15px",
    color: "#718096",
    fontWeight: "600",
  },
  tr: {
    borderBottom: "1px solid #eee",
  },
  td: {
    padding: "15px",
    color: "#2d3748",
  },
  buttonDelete: {
    padding: "6px 12px",
    backgroundColor: "#fff",
    color: "#e74c3c",
  },
  buttonStock: {
    marginRight: "5px",
    padding: "3px 8px",
    borderRadius: "6px",
    backgroundColor: "#f0f0f0",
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

export default Inventario;