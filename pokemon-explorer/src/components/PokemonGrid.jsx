import PokemonCard from "./PokemonCard";

function PokemonGrid({
  pokemon,
  favorites,
  toggleFavorite,
  onPokemonClick,
}) {
  if (pokemon.length === 0) {
    return <p className="empty-message">No Pokémon found.</p>;
  }

  return (
    <div className="pokemon-grid">
      {pokemon.map((p) => (
        <PokemonCard
          key={p.id}
          pokemon={p}
          isFavorite={favorites.includes(p.id)}
          onFavorite={toggleFavorite}
          onClick={() => onPokemonClick(p)}
        />
      ))}
    </div>
  );
}

export default PokemonGrid;
