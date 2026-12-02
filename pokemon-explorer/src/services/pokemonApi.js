const API_BASE_URL = "https://pokemon.sevgs.no/api/v2/pokemon?limit=151";

export async function getPokemon() {
  // Step 1: Fetch the list of Pokémon.
  const response = await fetch(API_BASE_URL);

  if (!response.ok) {
    throw new Error(`Failed to fetch Pokémon list: ${response.status}`);
  }

  const data = await response.json();

  // Step 2: Get the individual Pokémon URLs.
  const pokemonList = data.results;

  // Step 3: Fetch the details for each Pokémon.
  const detailedPokemon = await Promise.all(
    pokemonList.map(async (pokemon) => {
      const pokemonResponse = await fetch(pokemon.url);

      if (!pokemonResponse.ok) {
        throw new Error(`Failed to fetch ${pokemon.name}`);
      }

      const details = await pokemonResponse.json();

      // Step 4: Return the information we need.
      return {
        id: details.id,
        name: details.name,

        image:
          details.sprites?.other?.["official-artwork"]?.front_default ||
          details.sprites?.front_default ||
          "",

        types: details.types.map((type) => type.type.name),

        stats: details.stats,

        abilities: details.abilities.map(
          (ability) => ability.ability.name
        ),

        height: details.height,
        weight: details.weight,
      };
    })
  );

  return detailedPokemon;
}
