import { useEffect, useState } from "react";
import { initGlobalSearch, loadGen, loadPokemon } from "../api/pokemonApi.js";

// gere os dados, a pesquisa e os filtros
function usePokemonSearch() {
  const [pokemons, setPokemons] = useState([]);
  const [allPokemons, setAllPokemons] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("");
  const [selectedGeneration, setSelectedGeneration] = useState("");
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");
  const [nextOffset, setNextOffset] = useState(20);
  const [hasMore, setHasMore] = useState(true);

  // define os limites de cada geracao
  const generations = {
    1: [1, 151],
    2: [152, 251],
    3: [252, 386],
    4: [387, 493],
    5: [494, 649],
    6: [650, 721],
    7: [722, 809],
    8: [810, 905],
    9: [906, 1025],
  };

  // carrega a lista de todos os pokemon
  useEffect(() => {
    initGlobalSearch()
      .then(setAllPokemons)
      .catch(() => setError("Erro ao carregar Pokémon."));
  }, []);

  // carrega os primeiros 20 pokemon
  useEffect(() => {
    if (searchTerm.trim() !== "") return;

    let start = 1;
    let end = 1025;

    if (selectedGeneration) {
      start = generations[selectedGeneration][0];
      end = generations[selectedGeneration][1];
    }

    const limit = Math.min(20, end - start + 1);

    setLoading(true);

    loadGen(limit, start - 1)
      .then(setPokemons)
      .catch(() => setError("Erro ao carregar Pokémon."))
      .finally(() => setLoading(false));

    setNextOffset(start - 1 + limit);
    setHasMore(start - 1 + limit < end);
  }, [selectedGeneration, searchTerm]);

  // pesquisa por nome ou numero
  useEffect(() => {
    const query = searchTerm.trim().toLowerCase();

    if (query === "" || allPokemons.length === 0) return;

    let results = allPokemons.filter((pokemon) => pokemon.name.includes(query) || pokemon.id.toString() === query);

    // limita a pesquisa a geracao selecionada
    if (selectedGeneration) {
      const limits = generations[selectedGeneration];

      results = results.filter((pokemon) => pokemon.id >= limits[0] && pokemon.id <= limits[1]);
    }

    setSearching(true);

    Promise.all(results.slice(0, 20).map((pokemon) => loadPokemon(pokemon.id)))
      .then(setPokemons)
      .catch(() => setError("Erro na pesquisa."))
      .finally(() => setSearching(false));
  }, [searchTerm, selectedGeneration, allPokemons]);

  // carrega mais resultados
  function loadMore() {
    let end = 1025;

    if (selectedGeneration) {
      end = generations[selectedGeneration][1];
    }

    const limit = Math.min(20, end - nextOffset + 1);

    loadGen(limit, nextOffset).then((newPokemons) => {
      setPokemons([...pokemons, ...newPokemons]);
      setNextOffset(nextOffset + limit);
      setHasMore(nextOffset + limit < end);
    });
  }

  // filtra os resultados por tipo
  let visiblePokemons = pokemons;

  if (selectedType) {
    visiblePokemons = pokemons.filter((pokemon) => pokemon.types.some((type) => type.type.name === selectedType));
  }

  return {
    pokemons: visiblePokemons,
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
  };
}

export { usePokemonSearch };
