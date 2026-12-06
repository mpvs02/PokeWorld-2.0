import { useState } from "react";
import PokemonCard from "../components/PokemonCard.jsx";

// mostra a colecao de pokemon
function Collection({ collection, setCollection, teams, setTeams }) {
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  // remove um pokemon da coleção
  function removePokemon(id) {
    const updatedCollection = collection.filter(function (pokemon) {
      return pokemon.id !== id;
    });

    setCollection(updatedCollection);
  }

  // adiciona um pokemon a uma equipa
  function addToTeam(teamId) {
    const updatedTeams = teams.map(function (team) {
      if (team.id === teamId) {
        const alreadyAdded = team.pokemons.some(function (pokemon) {
          return pokemon.id === selectedPokemon.id;
        });

        if (alreadyAdded === true || team.pokemons.length >= 6) {
          return team;
        }

        return {
          ...team,
          pokemons: [...team.pokemons, selectedPokemon],
        };
      }

      return team;
    });

    setTeams(updatedTeams);
    setSelectedPokemon(null);
  }

  return (
    <main className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">A minha coleção</h1>

        <p className="rounded-xl bg-amber-100 px-4 py-2 font-bold">{collection.length} Pokémon</p>
      </div>

      {collection.length === 0 ? (
        <div className="mt-16 flex flex-col items-center text-center">
          <img src="./img/not-found.jpeg" alt="Coleção vazia" className="w-48" />
          <h2 className="mt-4 text-xl font-bold">Ainda não tens Pokémon na tua coleção!</h2>
          <p className="mt-2 text-gray-500">Visita a Pokédex e começa a guardar os teus Pokémon favoritos.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
          {collection.map(function (pokemon) {
            return (
              <div key={pokemon.id}>
                <PokemonCard pokemon={pokemon} selected={true} />

                <button
                  onClick={function () {
                    setSelectedPokemon(pokemon);
                  }}
                  className="mt-2 w-full rounded-lg bg-amber-400 px-3 py-2 text-sm font-bold transition hover:bg-amber-500"
                >
                  Adicionar à equipa
                </button>

                <button
                  onClick={function () {
                    removePokemon(pokemon.id);
                  }}
                  className="mt-2 w-full rounded-lg bg-red-100 px-3 py-2 text-sm font-bold text-red-600 transition hover:bg-red-200"
                >
                  Remover da coleção
                </button>
              </div>
            );
          })}
        </div>
      )}

      {selectedPokemon !== null ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <section className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">Escolhe uma equipa</h2>

              <button
                onClick={function () {
                  setSelectedPokemon(null);
                }}
                className="text-gray-500 hover:text-gray-800"
              >
                ✕
              </button>
            </div>

            {teams.length === 0 ? (
              <p className="text-gray-500">Ainda não tens equipas. Cria uma na página Equipas.</p>
            ) : (
              <div className="flex flex-col gap-3">
                {teams.map(function (team) {
                  const alreadyAdded = team.pokemons.some(function (pokemon) {
                    return pokemon.id === selectedPokemon.id;
                  });

                  const isFull = team.pokemons.length >= 6;

                  return (
                    <button
                      key={team.id}
                      onClick={function () {
                        addToTeam(team.id);
                      }}
                      disabled={alreadyAdded || isFull}
                      className="rounded-xl border p-4 text-left transition hover:bg-amber-50 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <p className="font-bold">{team.name}</p>
                      <p className="text-sm text-gray-500">{team.pokemons.length} / 6 Pokémon</p>
                      {alreadyAdded ? <p className="text-xs text-amber-600">Já pertence a esta equipa</p> : null}
                      {isFull ? <p className="text-xs text-red-500">Equipa completa</p> : null}
                    </button>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      ) : null}
    </main>
  );
}

export default Collection;
