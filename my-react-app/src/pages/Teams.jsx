import { useState } from "react";
import PokemonCard from "../components/PokemonCard.jsx";
import PokemonSearch from "../components/PokemonSearch.jsx";
import { usePokemonSearch } from "../hooks/usePokemonSearch.js";

// mostra e gere as equipas
function Teams({ teams, setTeams }) {
  const [teamName, setTeamName] = useState("");
  const [selectedTeam, setSelectedTeam] = useState(null);

  const {
    pokemons,
    searchTerm,
    setSearchTerm,
    selectedType,
    setSelectedType,
    selectedGeneration,
    setSelectedGeneration,
    loading,
    searching,
    error,
    loadMore,
    hasMore,
  } = usePokemonSearch();

  // cria uma equipa vazia
  function createTeam() {
    if (teamName.trim() === "") {
      return;
    }

    const newTeam = {
      id: Date.now(),
      name: teamName,
      pokemons: [],
    };

    setTeams([...teams, newTeam]);
    setTeamName("");
  }

  // remove uma equipa
  function deleteTeam(id) {
    const updatedTeams = teams.filter((team) => team.id !== id);
    setTeams(updatedTeams);

    if (selectedTeam === id) {
      setSelectedTeam(null);
    }
  }

  // adiciona um pokemon a equipa selecionada
  function addPokemon(pokemon) {
    const updatedTeams = teams.map((team) => {
      if (team.id === selectedTeam && team.pokemons.length < 6) {
        return {
          ...team,
          pokemons: [...team.pokemons, pokemon],
        };
      }

      return team;
    });

    setTeams(updatedTeams);
  }

  // mostra o botao para carregar mais
  function showLoadMore() {
    if (searchTerm !== "" || !hasMore) {
      return null;
    }

    return (
      <div className="col-span-full mt-6 flex justify-center">
        <button onClick={loadMore} className="rounded-xl bg-amber-400 px-6 py-3 font-bold hover:bg-amber-500">
          Carregar mais
        </button>
      </div>
    );
  }

  return (
    <main className="p-8">
      <h1 className="mb-6 text-3xl font-bold">As minhas equipas</h1>

      <div className="mb-8 flex gap-3">
        <input
          type="text"
          placeholder="Nome da equipa..."
          value={teamName}
          onChange={(event) => setTeamName(event.target.value)}
          className="rounded-xl border p-3"
        />

        <button onClick={createTeam} className="rounded-xl bg-amber-400 px-5 py-3 font-bold cursor-pointer">
          Criar Equipa
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {teams.map((team) => (
          <div key={team.id} className={`rounded-xl p-5 shadow transition ${selectedTeam === team.id ? "bg-amber-100 ring-2 ring-amber-400" : "bg-white"}`}>
            {" "}
            <h2 className="text-xl font-bold">{team.name}</h2>
            <p className="mt-2 text-gray-500">{team.pokemons.length} / 6 Pokémon</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {team.pokemons.map((pokemon) => (
                <div key={pokemon.id} className="text-center">
                  <img src={pokemon.sprites.front_default} alt={pokemon.name} className="w-16" />
                  <p className="text-xs capitalize">{pokemon.name}</p>
                </div>
              ))}
            </div>
            <button onClick={() => setSelectedTeam(team.id)} className="mt-3 rounded-lg bg-amber-400 px-4 py-2 font-bold cursor-pointer">
              Selecionar Equipa
            </button>
            <button onClick={() => deleteTeam(team.id)} className="ml-2 text-red-500 cursor-pointer">
              Eliminar
            </button>
          </div>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold">Escolhe os Pokémons</h2>

        <PokemonSearch
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          selectedType={selectedType}
          onTypeChange={setSelectedType}
          selectedGeneration={selectedGeneration}
          onGenerationChange={setSelectedGeneration}
        />

        {selectedTeam === null ? (
          <p className="mb-4 text-gray-500">Primeiro seleciona uma equipa para poderes adicionar Pokémon.</p>
        ) : (
          <p className="mb-4 text-gray-500">A adicionar Pokémon à equipa selecionada.</p>
        )}

        {error ? (
          <p>{error}</p>
        ) : loading || searching ? (
          <p>A carregar Pokémon...</p>
        ) : (
          <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
            {pokemons.map((pokemon) => {
              let isSelected = false;

              if (selectedTeam !== null) {
                const team = teams.find(function (team) {
                  return team.id === selectedTeam;
                });

                if (team !== undefined) {
                  isSelected = team.pokemons.some(function (teamPokemon) {
                    return teamPokemon.id === pokemon.id;
                  });
                }
              }

              return <PokemonCard key={pokemon.id} pokemon={pokemon} onClick={() => addPokemon(pokemon)} selected={isSelected} />;
            })}
            {showLoadMore()}
          </div>
        )}
      </section>
    </main>
  );
}

export default Teams;
