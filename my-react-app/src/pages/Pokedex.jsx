import { useState } from "react";
import PokemonCard from "../components/PokemonCard.jsx";
import PokemonModal from "../components/PokemonModal.jsx";
import PokemonSearch from "../components/PokemonSearch.jsx";
import { usePokemonSearch } from "../hooks/usePokemonSearch.js";

// mostra e filtra os pokemon
function Pokedex({ collection, setCollection }) {
  const [selectedPokemon, setSelectedPokemon] = useState(null);

  // adiciona um pokemon à coleção
  function addToCollection(pokemon) {
    const alreadyAdded = collection.some(function (item) {
      return item.id === pokemon.id;
    });

    if (alreadyAdded === true) {
      return;
    }

    setCollection([...collection, pokemon]);
  }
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

  // mostra o estado atual da pesquisa
  function showMessage() {
    if (error) {
      return <p>{error}</p>;
    }

    if (loading || searching) {
      return <p>A carregar Pokémon...</p>;
    }

    if (pokemons.length === 0) {
      return (
        <div className="flex flex-col items-center mt-8">
          <img src="./img/not-found.jpeg" alt="Pokémon não encontrado" className="w-48" />
          <p className="mt-4">Não foram encontrados Pokémon!</p>
        </div>
      );
    }

    return null;
  }

  // mostra o botao para carregar mais
  function showLoadMore() {
    if (searchTerm || !hasMore) {
      return null;
    }

    return (
      <div className="flex justify-center mt-8">
        <button onClick={loadMore} className="rounded-xl bg-amber-400 px-6 py-3 font-bold hover:bg-amber-500 hover:scale-105 transition cursor-pointer">
          Carregar mais
        </button>
      </div>
    );
  }

  return (
    <main className="p-8">
      <h1 className="mb-6 text-3xl font-bold">Pokédex</h1>
      <PokemonSearch
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        selectedType={selectedType}
        onTypeChange={setSelectedType}
        selectedGeneration={selectedGeneration}
        onGenerationChange={setSelectedGeneration}
      />
      {showMessage()}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:grid-cols-5">
        {pokemons.map((pokemon) => (
          <PokemonCard key={pokemon.id} pokemon={pokemon} onClick={() => setSelectedPokemon(pokemon)} />
        ))}
      </div>
      {showLoadMore()}
      <PokemonModal pokemon={selectedPokemon} onClose={() => setSelectedPokemon(null)} onAddToCollection={addToCollection} collection={collection} />{" "}
    </main>
  );
}

export default Pokedex;
