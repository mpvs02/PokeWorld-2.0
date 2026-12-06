import { typeColors, typeTranslations } from "../constants/pokemonTypes.js";

// mostra os detalhes do pokemon
function PokemonModal({ pokemon, onClose, onAddToCollection, collection }) {
  if (!pokemon) return null;
  const isInCollection = collection.some(function (item) {
    return item.id === pokemon.id;
  });

  const animatedSprite = pokemon.sprites.versions?.["generation-v"]?.["black-white"]?.animated?.front_default;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="pokemon-modal-title"
        className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-8"
      >
        <button type="button" onClick={onClose} aria-label="Fechar detalhes" className="float-right text-gray-500 hover:text-gray-800">
          ✕
        </button>
        <h2 id="pokemon-modal-title" className="text-2xl font-bold capitalize">
          {pokemon.name}
        </h2>
        <img src={animatedSprite || pokemon.sprites.front_default} alt={pokemon.name} className="mx-auto h-40 w-40" />
        <p className="text-center text-gray-400">#{pokemon.id}</p>
        <div className="mt-2 flex justify-center gap-2">
          {pokemon.types.map(({ type }) => (
            <span key={type.name} className={`${typeColors[type.name] || "bg-gray-400"} rounded-full px-3 py-1 text-xs capitalize text-white`}>
              {typeTranslations[type.name] || type.name}
            </span>
          ))}
        </div>
        <div className="mt-4 flex justify-center gap-8">
          <div className="text-center">
            <p className="text-xs text-gray-500">Altura</p>
            <p className="font-bold">{(pokemon.height / 10).toFixed(1)} m</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-500">Peso</p>
            <p className="font-bold">{(pokemon.weight / 10).toFixed(1)} kg</p>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-3">
          {pokemon.stats.map((stat) => (
            <div key={stat.stat.name} className="rounded-lg bg-amber-50 p-3">
              <p className="text-xs capitalize text-gray-500">{stat.stat.name.replace("-", " ")}</p>
              <p className="text-xl font-bold text-gray-800">{stat.base_stat}</p>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={function () {
            onAddToCollection(pokemon);
          }}
          disabled={isInCollection}
          className="mt-6 w-full rounded-xl bg-amber-400 px-5 py-3 font-bold transition hover:bg-amber-500 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500"
        >
          {isInCollection ? "Já está na coleção" : "Adicionar à coleção"}
        </button>
      </section>
    </div>
  );
}

export default PokemonModal;
