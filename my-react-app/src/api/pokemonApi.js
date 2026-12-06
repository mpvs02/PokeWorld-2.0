// carrega os pokemon de uma geracao
export function loadGen(limit, offset) {
  const url = "https://pokeapi.co/api/v2/pokemon?limit=" + limit + "&offset=" + offset;

  return fetch(url)
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      let promises = [];

      // carrega os detalhes de cada pokemon
      for (let i = 0; i < data.results.length; i++) {
        let pokemonId = offset + i + 1;

        promises.push(
          fetch("https://pokeapi.co/api/v2/pokemon/" + pokemonId).then(function (response) {
            return response.json();
          }),
        );
      }

      // espera que todos os pokemons sejam carregados
      return Promise.all(promises);
    })
    .catch(function (error) {
      console.error("Error loading Pokémon:", error);
      throw error;
    });
}

// carrega os nomes e numeros de todos os pokemon
export function initGlobalSearch() {
  return fetch("https://pokeapi.co/api/v2/pokemon?limit=1025")
    .then(function (response) {
      return response.json();
    })
    .then(function (data) {
      let globalMasterList = [];

      for (let i = 0; i < data.results.length; i++) {
        let pokemon = data.results[i];

        globalMasterList.push({
          name: pokemon.name,
          id: i + 1,
          url: pokemon.url,
        });
      }

      return globalMasterList;
    })
    .catch(function (error) {
      console.error("Error loading Pokémon list:", error);
      throw error;
    });
}

// carrega os detalhes de um pokemon pelo numero
export function loadPokemon(id) {
  return fetch("https://pokeapi.co/api/v2/pokemon/" + id)
    .then(function (response) {
      return response.json();
    })
    .catch(function (error) {
      console.error("Error loading Pokémon:", error);
      throw error;
    });
}
