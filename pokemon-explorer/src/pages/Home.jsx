import { useMemo, useState } from "react";

import SearchBar from "../components/SearchBar";
import TypeFilter from "../components/TypeFilter";
import PokemonGrid from "../components/PokemonGrid";
import Pagination from "../components/Pagination";

const ITEMS_PER_PAGE = 12;

function Home({ pokemon, favorites, toggleFavorite }) {
  const [search, setSearch] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const allTypes = useMemo(() => {
    return [...new Set(pokemon.flatMap((p) => p.types))].sort();
  }, [pokemon]);

  const filteredPokemon = useMemo(() => {
    return pokemon.filter((p) => {
      const matchesSearch = p.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesType =
        selectedType === "all" ||
        p.types.includes(selectedType);

      return matchesSearch && matchesType;
    });
  }, [pokemon, search, selectedType]);

  const totalPages = Math.ceil(
    filteredPokemon.length / ITEMS_PER_PAGE
  );

  const currentPokemon = filteredPokemon.slice(
    (currentPage - 1) * ITEMS_PER_PAGE,
    currentPage * ITEMS_PER_PAGE
  );

  return (
    <main className="main-content">

      <section className="hero">
        <p className="eyebrow">
          ★ YOUR POKÉMON ADVENTURE STARTS HERE ★
        </p>

        <h1>
          Welcome to the
          <br />
          Pokémon world!
        </h1>

        <p>
          Explore the original 151 Pokémon.
          Find your favourites and build your collection.
        </p>
      </section>

      <SearchBar
        search={search}
        setSearch={(value) => {
          setSearch(value);
          setCurrentPage(1);
        }}
      />

      <div className="toolbar">
        <TypeFilter
          types={allTypes}
          selectedType={selectedType}
          setSelectedType={(type) => {
            setSelectedType(type);
            setCurrentPage(1);
          }}
        />
      </div>

      <p className="results-count">
        Showing {filteredPokemon.length} Pokémon
      </p>

      <PokemonGrid
        pokemon={currentPokemon}
        favorites={favorites}
        toggleFavorite={toggleFavorite}
      />

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />

    </main>
  );
}

export default Home;
