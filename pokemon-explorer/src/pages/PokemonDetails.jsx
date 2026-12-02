import { useParams, useNavigate } from "react-router-dom";

function PokemonDetails({ pokemon }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const selectedPokemon = pokemon?.find(
    (p) => p.id === Number(id)
  );

  if (!pokemon || pokemon.length === 0) {
    return (
      <main className="page-container">
        <h2>Loading Pokémon...</h2>
      </main>
    );
  }

  if (!selectedPokemon) {
    return (
      <main className="page-container">
        <h2>Pokémon not found</h2>
        <button onClick={() => navigate("/")}>
          Back to Pokédex
        </button>
      </main>
    );
  }

  const stats = Array.isArray(selectedPokemon.stats)
    ? selectedPokemon.stats.map((stat) => ({
        name: stat.stat?.name ?? stat.name ?? "Stat",
        value: stat.base_stat ?? stat.value ?? 0,
      }))
    : Object.entries(selectedPokemon.stats ?? {}).map(
        ([name, value]) => ({ name, value })
      );

  const abilities = selectedPokemon.abilities ?? [];
  const types = selectedPokemon.types ?? [];

  return (
    <main className="page-container details-page">
      <button
        className="back-button"
        onClick={() => navigate("/")}
      >
        ← Back to Pokédex
      </button>

      <section className="details-modal">
        <div className="details-header">
          {selectedPokemon.image && (
            <img
              src={selectedPokemon.image}
              alt={selectedPokemon.name}
            />
          )}

          <div>
            <span>
              #{String(selectedPokemon.id).padStart(3, "0")}
            </span>

            <h1>{selectedPokemon.name}</h1>

            <div className="pokemon-types">
              {types.map((type) => (
                <span
                  className={`type-badge ${type.toLowerCase()}`}
                  key={type}
                >
                  {type}
                </span>
              ))}
            </div>
          </div>
        </div>

        <h3>About</h3>
        <p>
          {selectedPokemon.description ||
            "No description available."}
        </p>

        <h3>Abilities</h3>
        <div className="abilities">
          {abilities.length > 0
            ? abilities.map((ability, index) => (
                <span key={index}>
                  {typeof ability === "string"
                    ? ability
                    : ability.ability?.name ?? ability.name}
                </span>
              ))
            : <span>No abilities available.</span>}
        </div>

        <h3>Base Stats</h3>

        <div className="stats-container">
          {stats.map((stat) => (
            <div className="stat-row" key={stat.name}>
              <span className="stat-name">{stat.name}</span>
              <span className="stat-value">{stat.value}</span>

              <div className="stat-background">
                <div
                  className="stat-fill"
                  style={{
                    width: `${Math.min(
                      (stat.value / 255) * 100,
                      100
                    )}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default PokemonDetails;
