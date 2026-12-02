import { useNavigate } from "react-router-dom";

function PokemonCard({ pokemon, isFavorite, onFavorite }) {
  const navigate = useNavigate();

  return (
    <article className="pokemon-card">
      <button
        className={`favorite-button ${isFavorite ? "favorited" : ""}`}
        onClick={(event) => {
          event.stopPropagation();
          onFavorite(pokemon.id);
        }}
        aria-label="Toggle favorite"
      >
        ♥
      </button>

      <div
        className="pokemon-image"
        onClick={() => navigate(`/pokemon/${pokemon.id}`)}
      >
        {pokemon.image ? (
          <img src={pokemon.image} alt={pokemon.name} />
        ) : (
          <span>No image available</span>
        )}
      </div>

      <div
        className="pokemon-info"
        onClick={() => navigate(`/pokemon/${pokemon.id}`)}
      >
        <span className="pokemon-number">
          #{String(pokemon.id).padStart(3, "0")}
        </span>

        <h3>{pokemon.name}</h3>

        <div className="pokemon-types">
          {pokemon.types.map((type) => (
            <span
              className={`type-badge ${type.toLowerCase()}`}
              key={type}
            >
              {type}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export default PokemonCard;
