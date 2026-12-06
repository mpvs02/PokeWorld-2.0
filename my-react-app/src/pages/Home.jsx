import { Link } from "react-router";

// usa a imagem de fundo
const homeBackground = "./img/home-background.jpeg";

// cria o endereco do sprite pelo numero
function spriteUrl(id) {
  return "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/" + id + ".png";
}

// guarda as secçoes mostradas na pagina
const sections = [
  { title: "Pokédex", text: "Pesquisa e filtra os 1025 Pokémon", path: "/pokedex", pokemonId: 25 },
  { title: "Coleção", text: "Guarda os teus Pokémon favoritos e dá-lhes alcunhas.", path: "/colecao", pokemonId: 133 },
  { title: "Equipas", text: "Monta equipas de até 6 Pokémon para levar à arena.", path: "/equipas", pokemonId: 6 },
  { title: "Arena", text: "Põe as tuas equipas a combater, turno a turno.", path: "/arena", pokemonId: 448 },
];

// mostra o inicio e os atalhos do site
function Home() {
  return (
    <main className="mx-auto max-w-6xl p-6">
      {/* banner principal */}
      <section
        className="relative flex min-h-120 items-center overflow-hidden rounded-3xl bg-cover bg-center shadow-lg"
        style={{ backgroundImage: "url(" + homeBackground + ")" }}
      >
        <div className="absolute inset-0 bg-linear-to-r from-black/60 via-black/30 to-transparent"></div>

        <div className="relative z-10 max-w-xl p-8 md:p-16">
          <p className="mb-3 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-widest text-white backdrop-blur">
            Bem-vindo ao PokéWorld
          </p>

          <h1 className="text-5xl font-black leading-tight text-white drop-shadow-lg md:text-6xl">A tua aventura começa aqui.</h1>

          <p className="mt-5 max-w-md text-lg text-white/90 drop-shadow">Explora o mundo Pokémon, descobre novas espécies e constrói a tua própria equipa.</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/pokedex" className="rounded-full bg-amber-400 px-6 py-3 font-bold hover:bg-amber-500 hover:scale-105 transition cursor-pointer">
              Começar aventura
            </Link>
            <Link to="/equipas" className="rounded-full border-2 border-white/80 px-7 py-3 font-bold text-white transition hover:bg-white/15">
              Ver equipas
            </Link>
          </div>
        </div>
      </section>

      {/* atalhos para as secçoes */}
      <section className="mt-14">
        <h2 className="text-center text-3xl font-black text-gray-800">O que podes fazer</h2>
        <p className="mt-2 text-center text-gray-500">Tudo o que precisas para te tornares um mestre Pokémon.</p>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {sections.map((section) => (
            <Link
              key={section.path}
              to={section.path}
              className="group flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-amber-100 transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-amber-100 transition group-hover:bg-amber-200">
                <img src={spriteUrl(section.pokemonId)} alt="" className="h-20 w-20" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-gray-800">{section.title}</h3>
              <p className="mt-2 text-sm text-gray-500">{section.text}</p>
              <span className="mt-4 text-sm font-semibold text-amber-400 group-hover:underline">Explorar →</span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Home;
