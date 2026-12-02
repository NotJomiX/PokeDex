import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { getPokemon } from "./services/pokemonApi";

import Header from "./components/Header";

import Home from "./pages/Home";
import PokemonDetails from "./pages/PokemonDetails";
import Favorites from "./pages/Favorites";
import NotFound from "./pages/NotFound";

import "./App.css";

function App() {
  const [pokemon, setPokemon] = useState([]);
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(
      localStorage.getItem("pokemon-favorites") || "[]"
    );
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadPokemon() {
      try {
        const data = await getPokemon();
        setPokemon(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadPokemon();
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "pokemon-favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  function toggleFavorite(id) {
    setFavorites((previous) =>
      previous.includes(id)
        ? previous.filter((favoriteId) => favoriteId !== id)
        : [...previous, id]
    );
  }

  return (
    <BrowserRouter>
      <div className="app">

        <Header favoritesCount={favorites.length} />

        {loading && (
          <p className="status-message">
            Loading Pokémon...
          </p>
        )}

        {error && (
          <p className="error-message">{error}</p>
        )}

        {!loading && !error && (
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  pokemon={pokemon}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                />
              }
            />

            <Route
              path="/pokemon/:id"
              element={
                <PokemonDetails pokemon={pokemon} />
              }
            />

            <Route
              path="/favorites"
              element={
                <Favorites
                  pokemon={pokemon}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                />
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        )}

      </div>
    </BrowserRouter>
  );
}

export default App;
