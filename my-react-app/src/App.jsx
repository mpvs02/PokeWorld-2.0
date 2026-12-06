import { HashRouter, Routes, Route } from "react-router";
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

import Home from "./pages/Home.jsx";
import Pokedex from "./pages/Pokedex.jsx";
import Collection from "./pages/Collection.jsx";
import Teams from "./pages/Teams.jsx";
import TeamEditor from "./pages/TeamEditor.jsx";
import Arena from "./pages/Arena.jsx";
import History from "./pages/History.jsx";

// prepara as páginas e guarda as equipas e a coleção
function App() {
  const [battleHistory, setBattleHistory] = useState(function () {
    const savedHistory = localStorage.getItem("battleHistory");

    if (savedHistory !== null) {
      return JSON.parse(savedHistory);
    }

    return [];
  });
  const [teams, setTeams] = useState(function () {
    const savedTeams = localStorage.getItem("teams");

    if (savedTeams !== null) {
      return JSON.parse(savedTeams);
    }

    return [];
  });

  const [collection, setCollection] = useState(function () {
    const savedCollection = localStorage.getItem("collection");

    if (savedCollection !== null) {
      return JSON.parse(savedCollection);
    }

    return [];
  });
  useEffect(
    function () {
      localStorage.setItem("teams", JSON.stringify(teams));
    },
    [teams],
  );

  useEffect(
    function () {
      localStorage.setItem("collection", JSON.stringify(collection));
    },
    [collection],
  );
  useEffect(
    function () {
      localStorage.setItem("battleHistory", JSON.stringify(battleHistory));
    },
    [battleHistory],
  );

  return (
    <HashRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/pokedex" element={<Pokedex collection={collection} setCollection={setCollection} />} />
        <Route path="/colecao" element={<Collection collection={collection} setCollection={setCollection} teams={teams} setTeams={setTeams} />} />
        <Route path="/equipas" element={<Teams teams={teams} setTeams={setTeams} />} />
        <Route path="/equipas/:id" element={<TeamEditor />} />
        <Route path="/arena" element={<Arena teams={teams} battleHistory={battleHistory} setBattleHistory={setBattleHistory} />} />{" "}
        <Route path="/historico" element={<History battleHistory={battleHistory} />} />{" "}
      </Routes>

      <Footer />
    </HashRouter>
  );
}

export default App;
