import { useState, useEffect } from "react";
import { getPokemon } from "./api/pokeApi";
import Buscador from "./components/Buscador";
import PokemonCard from "./components/PokemonCard";

export default function App() {
  const [pokemon, setPokemon] = useState(null);
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");

  const buscar = async (valor) => {
    setCargando(true);
    setError("");
    try {
      const data = await getPokemon(valor);
      setPokemon(data);
    } catch (err) {
      setPokemon(null);
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    buscar("pikachu");
  }, []);

  return (
    <>
      <header>
        <h1>
          <span className="luz"></span> Pokédex
        </h1>
        <Buscador onBuscar={buscar} />
      </header>

      <main>
        {cargando && <p id="mensaje">Buscando...</p>}
        {error && (
          <p id="mensaje" className="error">
            {error}
          </p>
        )}
        {!cargando && !error && !pokemon && (
          <p id="mensaje">Busca un Pokémon para empezar.</p>
        )}
        {!cargando && pokemon && <PokemonCard pokemon={pokemon} />}
      </main>

      <footer>Datos de PokéAPI · Hecho por Orlanxavier Iglesias</footer>
    </>
  );
}