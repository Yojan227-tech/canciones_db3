import { useState } from "react";

export default function App() {
  const [titulo, setTitulo] = useState("");
  const [artista, setArtista] = useState("");

  const guardar = async (e) => {
    e.preventDefault();
    await fetch("http://localhost:5000/canciones", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ titulo, artista }),
    });
    setTitulo("");
    setArtista("");
  };

  return (
    <form onSubmit={guardar}>
      <input placeholder="Titulo" value={titulo} onChange={(e) => setTitulo(e.target.value)} />
      <input placeholder="Artista" value={artista} onChange={(e) => setArtista(e.target.value)} />
      <button>Guardar</button>
    </form>
  );
}