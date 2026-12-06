import { typeColors, typeTranslations } from "../constants/pokemonTypes.js";

// apresenta um pokemon num cartao
function PokemonCard({ pokemon, onClick, selected }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`w-full rounded-xl p-4 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md cursor-pointer ${
        selected === true ? "bg-amber-100 ring-2 ring-amber-400" : "bg-white"
      }`}
      aria-label={`Ver detalhes de ${pokemon.name}`}
    >
      <img src={pokemon.sprites.front_default} alt={pokemon.name} className="mx-auto h-24 w-24" loading="lazy" />
      <h2 className="font-bold capitalize">{pokemon.name}</h2>
      <div className="mt-2 flex justify-center gap-2">
        {pokemon.types.map(({ type }) => (
          <span key={type.name} className={`${typeColors[type.name] || "bg-gray-400"} rounded-full px-3 py-1 text-xs capitalize text-white`}>
            {typeTranslations[type.name] || type.name}
          </span>
        ))}
      </div>
      <p className="text-sm text-gray-400">#{pokemon.id}</p>
    </button>
  );
}

export default PokemonCard;
