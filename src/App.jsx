import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error("Erro ao carregar usuários:", err));
  }, []);

  const filtered = users.filter((u) =>
  u.name.toLowerCase().includes(search.toLowerCase()) ||
  u.email.toLowerCase().includes(search.toLowerCase()) ||
  u.phone.toLowerCase().includes(search.toLowerCase()) ||
  u.address.city.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div className="app">
      <header className="header">
        <h1>Dados Pessoais</h1>

        <div style={{ display: "flex", gap: "8px", alignItems: "center", justifyContent: "center", width: "70%" }}>
          <input
            className="search"
            type="text"
            placeholder="Pesquisar dados..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button className="search" onClick={() => setSearch("")}>Limpar Filtro
          </button>
        </div>
      </header>

      <p className="results">
  Mostrando {filtered.length} de {users.length} usuários</p>

      <ul className="list">
  {filtered.map((u) => (
    <li className="card" key={u.id}>
      <div className="title">👤 {u.name}</div>
      <div className="phone">📞 {u.phone}</div>
      <div className="muted">📧 {u.email}</div>
      <div className="city">🏙️ {u.address.city}</div>
      <div className="company">🏢 {u.company.name}</div>
      <a
        className="link"
        href={`http://${u.website}`}
        target="_blank"
        rel="noreferrer"
      >
        🌐 {u.website}
      </a>
    </li>
  ))}
</ul>
    </div>
  );
}

export default App;
