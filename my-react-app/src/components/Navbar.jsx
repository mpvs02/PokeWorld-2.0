import { NavLink } from "react-router";

// mostra a navegacao principal
function Navbar() {
  const leftLinks = [
    { name: "Início", path: "/" },
    { name: "Pokédex", path: "/pokedex" },
    { name: "Coleção", path: "/colecao" },
  ];

  const rightLinks = [
    { name: "Equipas", path: "/equipas" },
    { name: "Arena", path: "/arena" },
    { name: "Histórico", path: "/historico" },
  ];

  // escolhe o estilo do link ativo
  function getLinkClass(isActive) {
    return `rounded-full px-3 py-2 text-sm font-semibold transition-colors ${isActive ? "bg-amber-100 text-amber-700" : "text-gray-600 hover:bg-gray-100"}`;
  }

  return (
    <nav className="grid grid-cols-3 items-center bg-white px-8 py-4 shadow-sm">
      {/* links da esquerda */}
      <div className="flex items-center justify-end gap-2 pr-6">
        {" "}
        {leftLinks.map((link) => (
          <NavLink key={link.path} to={link.path} end={link.path === "/"} className={({ isActive }) => getLinkClass(isActive)}>
            {link.name}
          </NavLink>
        ))}
      </div>

      {/* logotipo central */}
      <div className="flex justify-center">
        <img src="./img/logo.png" alt="PokéWorld" className="h-14 w-auto object-contain" />
      </div>

      {/* links da direita */}
      <div className="flex items-center justify-start gap-2 pl-6">
        {" "}
        {rightLinks.map((link) => (
          <NavLink key={link.path} to={link.path} className={({ isActive }) => getLinkClass(isActive)}>
            {link.name}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;
