import { pokemonTypes, typeTranslations } from "../constants/pokemonTypes.js";

// mostra a pesquisa e os filtros
function PokemonSearch({ searchTerm, onSearchChange, selectedType, onTypeChange, selectedGeneration, onGenerationChange }) {
  return (
    <div className="mb-6 flex w-full max-w-2xl flex-col gap-3 sm:flex-row">
      <input
        type="search"
        placeholder="Pesquisar por nome ou número..."
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
        className="w-full rounded-xl border border-gray-300 p-3 focus:outline-none focus:ring-2 focus:ring-amber-400"
      />

      <select value={selectedType} onChange={(event) => onTypeChange(event.target.value)} className="rounded-xl border border-gray-300 bg-white p-3 capitalize">
        <option value="">Todos os tipos</option>
        {pokemonTypes.map((type) => (
          <option key={type} value={type}>
            {typeTranslations[type]}
          </option>
        ))}
      </select>

      <select
        value={selectedGeneration}
        onChange={(event) => onGenerationChange(event.target.value)}
        className="rounded-xl border border-gray-300 bg-white p-3"
      >
        <option value="">Todas as gerações</option>
        <option value="1">Geração I</option>
        <option value="2">Geração II</option>
        <option value="3">Geração III</option>
        <option value="4">Geração IV</option>
        <option value="5">Geração V</option>
        <option value="6">Geração VI</option>
        <option value="7">Geração VII</option>
        <option value="8">Geração VIII</option>
        <option value="9">Geração IX</option>
      </select>
    </div>
  );
}

export default PokemonSearch;
