function Favorites({ pokemon, favorites, onFavorite }) {
  const favoritePokemon = pokemon.filter((p) =>
    favorites.includes(p.id)
  );

  return (
    <main className="page-container">
      <h1>My Favorites</h1>

      {favoritePokemon.length === 0 ? (
        <p>You haven't added any Pokémon to your favorites yet.</p>
      ) : (
        <div className="pokemon-grid">
          {favoritePokemon.map((p) => (
            <article className="pokemon-card" key={p.id}>
              <button
                className="favorite-button favorited"
                onClick={() => onFavorite(p.id)}
                aria-label={`Remove ${p.name} from favorites`}
              >
                ♥
              </button>

              <img src={p.image} alt={p.name} />

              <div className="pokemon-info">
                <span className="pokemon-number">
                  #{String(p.id).padStart(3, "0")}
                </span>
                <h3>{p.name}</h3>
                <div className="pokemon-types">
                  {p.types.map((type) => (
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
          ))}
        </div>
      )}
    </main>
  );
}

export default Favorites;
