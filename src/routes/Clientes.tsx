import { useEffect, useState } from "react";

interface Clientes {
  id: number;
  nombre: string;
  email: string;
  telefono: string;
}

function Clientes() {
  const [clientes, setClientes] = useState<Clientes[]>([]);
  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: ""
  });

  const obtenerClientes = () => {
    fetch("http://127.0.0.1:8000/api/clientes")
      .then(res => res.json())
      .then(data => setClientes(data));
  };

  useEffect(() => {
    obtenerClientes();
  }, []);

  const crearCliente = async (e: React.FormEvent) => {
  e.preventDefault();

  try {
    const res = await fetch("http://127.0.0.1:8000/api/clientes", {
  method: "POST",
  headers: { 
    "Content-Type": "application/json",
    "Accept": "application/json"
  },
  body: JSON.stringify(form)
});

    if (!res.ok) {
      const errorData = await res.json();
      alert("Error al crear cliente: " + JSON.stringify(errorData));
      return; 
    }

    setForm({ nombre: "", email: "", telefono: "" });
    obtenerClientes();

  } catch (error) {
    console.error("Error de red:", error);
    alert("Hubo un error al conectar con el servidor.");
  }
};

  const eliminarCliente = async (id: number) => {
    if (confirm("¿Estás seguro de eliminar este cliente?")) {
      await fetch(`http://127.0.0.1:8000/api/clientes/${id}`, {
        method: "DELETE"
      });
      obtenerClientes();
    }
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1 style={styles.title}>Gestión de Clientes</h1>
      </header>

      <section style={styles.card}>
        <h2 style={styles.cardTitle}>Agregar Nuevo Cliente</h2>
        <form onSubmit={crearCliente} style={styles.form}>
          <div style={styles.inputGroup}>
            <input
              style={styles.input}
              placeholder="Nombre completo"
              value={form.nombre}
              onChange={e => setForm({ ...form, nombre: e.target.value })}
            />
            <input
              style={styles.input}
              placeholder="Email"
              value={form.email}
              onChange={e => setForm({ ...form, email: e.target.value })}
            />
            <input
              style={styles.input}
              placeholder="Teléfono"
              value={form.telefono}
              onChange={e => setForm({ ...form, telefono: e.target.value })}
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
              <th style={styles.th}>Nombre</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Teléfono</th>
              <th style={styles.th}>Acciones</th>
          </thead>
          <tbody>
            {clientes.map(cliente => (
              <tr key={cliente.id}>
                <td style={styles.td}><strong>{cliente.nombre}</strong></td>
                <td style={styles.td}>{cliente.email}</td>
                <td style={styles.td}>{cliente.telefono || "-"}</td>
                <td style={styles.td}>
                  <button 
                    onClick={() => eliminarCliente(cliente.id)} 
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
    fontFamily: "'Segoe UI', Roboto, sans-serif",
    backgroundColor: "#f8f9fa",
  },
  header: {
  },
  title: {
    color: "#2c3e50",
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
  },
  form: {
    display: "flex",
  },
  inputGroup: {
    display: "flex",
  },
  input: {
    flex: 1,
    padding: "12px 15px",
    borderRadius: "8px",
    border: "1px solid #ddd",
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
  th: {
    padding: "15px",
    color: "#718096",
    fontWeight: "600",
  },
  td: {
    padding: "15px",
    color: "#2d3748",
  },
  buttonDelete: {
    padding: "6px 12px",
    backgroundColor: "#fff",
    color: "#e74c3c",
    borderRadius: "6px",
  },
};

export default Clientes;