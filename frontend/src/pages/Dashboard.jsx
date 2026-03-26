import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [resources, setResources] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [status, setStatus] = useState("");
  const [location, setLocation] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      window.location.href = "/";
      return;
    }

    fetchResources();
  }, []);

  const fetchResources = async () => {
    try {
      setLoading(true);

      const response = await axios.get("http://localhost:3000/resources", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setResources(response.data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const createResource = async () => {
    try {
      setLoading(true);

      await axios.post(
        "http://localhost:3000/resources",
        {
          name,
          type,
          status,
          location,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("✅ Recurso criado com sucesso!");

      setName("");
      setType("");
      setStatus("");
      setLocation("");

      fetchResources();

      setTimeout(() => setMessage(""), 3000);
    } catch (error) {
      console.log(error);
      setMessage("❌ Erro ao criar recurso");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="layout">

      {/* SIDEBAR */}
      <div className="sidebar">
        <h2>⚡ Wayne</h2>

        <button>Dashboard</button>
        <button>Recursos</button>

        <button onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/";
        }}>
          Sair
        </button>
      </div>

      {/* CONTEÚDO */}
      <div className="content">
        <div className="header">
          <h1>Dashboard</h1>
        </div>

        {/* MENSAGEM */}
        {message && <p className="message">{message}</p>}

        {/* FORM */}
        <h2>Criar Recurso</h2>

        <input placeholder="Nome" value={name} onChange={(e) => setName(e.target.value)} />
        <input placeholder="Tipo" value={type} onChange={(e) => setType(e.target.value)} />
        <input placeholder="Status" value={status} onChange={(e) => setStatus(e.target.value)} />
        <input placeholder="Local" value={location} onChange={(e) => setLocation(e.target.value)} />

        <button onClick={createResource}>
          {loading ? "Carregando..." : "Cadastrar"}
        </button>

        {/* LISTA */}
        <h2>Recursos</h2>

        {loading ? (
          <div className="loader"></div>
        ) : (
          resources.map((item) => (
            <div key={item.id} className="resource-card">
              <p><strong>{item.name}</strong></p>
              <p>{item.type} | {item.status}</p>
              <p>{item.location}</p>
            </div>
          ))
        )}
      </div>

    </div>
  );
}

export default Dashboard;