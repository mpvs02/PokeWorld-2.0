import { Link } from "react-router";

// guarda os dados mostrados no rodape
const author = {
  name: "Marta Santos",
  number: "136934",
  github: "https://github.com/mpvs02",
};

const course = {
  project: "Miniprojeto M2B",
  subject: "Tecnologias e Desenvolvimento Web",
  shortSubject: "TDW",
  degree: "Comunicação e Tecnologias Web",
  school: "Universidade de Aveiro",
  year: "2026",
};

function Footer() {
  return (
    <footer className="mt-16 border-t border-amber-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-10 md:grid-cols-3">
        <div>
          <img src="./img/logo.png" alt="PokéWorld" className="h-12 w-auto" />
          <p className="mt-3 text-sm text-gray-500">Explora, apanha e combate. Uma versão em React do PokéWorld, feita para o {course.project}.</p>
          <div className="mt-4 flex flex-wrap gap-2 text-sm">
            <Link to="/pokedex" className="text-gray-600 hover:text-amber-400 ">
              Pokédex
            </Link>
            <span className="text-gray-300">·</span>
            <Link to="/equipas" className="text-gray-600 hover:text-amber-400">
              Equipas
            </Link>
            <span className="text-gray-300">·</span>
            <Link to="/arena" className="text-gray-600 hover:text-amber-400">
              Arena
            </Link>
          </div>
        </div>

        <div>
          <p className="mt-3 font-semibold text-gray-800">{author.name}</p>
          <p className="text-sm text-gray-500">Nº {author.number}</p>
          <a href={author.github} target="_blank" rel="noreferrer" className="mt-1 inline-block text-sm text-amber-400 hover:underline">
            GitHub
          </a>

          <p className="mt-3 text-sm text-gray-600">
            {course.subject} ({course.shortSubject}) · {course.degree}
          </p>
          <p className="text-sm text-gray-500">{course.school}</p>
        </div>

        <div>
          <p className="mt-3 text-sm text-gray-600">
            Toda a informação sobre os Pokémon vem da{" "}
            <a href="https://pokeapi.co" target="_blank" rel="noreferrer" className="font-semibold text-amber-400 hover:underline">
              PokéAPI
            </a>
            , uma API pública e gratuita.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
