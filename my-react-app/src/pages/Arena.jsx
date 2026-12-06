import { useState } from "react";

// gere a escolha das equipas e as batalhas
function Arena({ teams, battleHistory, setBattleHistory }) {
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [firstPokemon, setFirstPokemon] = useState(null);
  const [opponentTeam, setOpponentTeam] = useState([]);
  const [battleStarted, setBattleStarted] = useState(false);
  const [opponentIndex, setOpponentIndex] = useState(0);
  const [opponentHP, setOpponentHP] = useState(100);
  const [teamHP, setTeamHP] = useState([]);
  const [battleFinished, setBattleFinished] = useState(false);
  const [playerIndex, setPlayerIndex] = useState(0);

  // verifica se este pokemon esta selecionado
  function isSelected(pokemon) {
    if (firstPokemon === null) {
      return false;
    }

    if (firstPokemon.id === pokemon.id) {
      return true;
    }

    return false;
  }

  // carrega uma equipa adversaria aleatoria
  function getOpponent() {
    const numberOfPokemons = selectedTeam.pokemons.length;

    const requests = [];

    for (let i = 0; i < numberOfPokemons; i++) {
      const randomId = Math.floor(Math.random() * 1025) + 1;

      const request = fetch("https://pokeapi.co/api/v2/pokemon/" + randomId).then(function (response) {
        return response.json();
      });

      requests.push(request);
    }

    Promise.all(requests).then(function (data) {
      setOpponentTeam(data);
      setOpponentIndex(0);
      setOpponentHP(100);
    });
  }

  function attack() {
    // calcula o dano do ataque
    const damage = Math.floor(Math.random() * 11) + 10;

    const remainingHP = opponentHP - damage;

    if (remainingHP > 0) {
      setOpponentHP(remainingHP);

      // calcula o contra-ataque
      const opponentDamage = Math.floor(Math.random() * 11) + 10;

      const updatedHP = [...teamHP];

      updatedHP[playerIndex] = updatedHP[playerIndex] - opponentDamage;

      if (updatedHP[playerIndex] < 0) {
        updatedHP[playerIndex] = 0;
      }

      setTeamHP(updatedHP);

      // verifica se todos os teus pokemon foram derrotados
      const allDefeated = updatedHP.every(function (hp) {
        return hp === 0;
      });

      if (allDefeated === true) {
        setBattleFinished(true);
        saveBattle("Derrota");
      }

      return;
    }

    // avanca para o proximo adversario
    if (opponentIndex < opponentTeam.length - 1) {
      setOpponentIndex(opponentIndex + 1);
      setOpponentHP(100);
      return;
    }

    // termina a batalha quando todos perdem
    // termina a batalha quando todos os adversários são derrotados
    setOpponentHP(0);
    setBattleFinished(true);
    saveBattle("Vitória");
  }

  // troca o pokemon em combate
  function switchPokemon(index) {
    setPlayerIndex(index);
  }
  // limpa os dados da batalha
  function resetBattle() {
    setSelectedTeam(null);
    setFirstPokemon(null);
    setOpponentTeam([]);
    setOpponentIndex(0);
    setPlayerIndex(0);
    setOpponentHP(100);
    setTeamHP([]);
    setBattleFinished(false);
    setBattleStarted(false);
  }
  // guarda o resultado da batalha
  function saveBattle(result) {
    const newBattle = {
      id: Date.now(),
      date: new Date().toLocaleString("pt-PT"),
      result: result,
      team: selectedTeam.name,
      opponent: opponentTeam.map(function (pokemon) {
        return pokemon.name;
      }),
    };

    setBattleHistory([newBattle, ...battleHistory]);
  }

  return (
    <main className="p-8">
      {battleStarted === false ? (
        <div>
          <h1 className="mb-6 text-3xl font-bold">Arena de Batalha</h1>

          <h2 className="mb-4 text-xl font-bold">Escolhe a tua equipa</h2>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {teams.map((team) => (
              <button
                key={team.id}
                onClick={function () {
                  setSelectedTeam(team);
                  setFirstPokemon(null);
                  setOpponentTeam([]);
                  setPlayerIndex(0);
                  setOpponentIndex(0);

                  const initialHP = team.pokemons.map(function () {
                    return 100;
                  });

                  setTeamHP(initialHP);
                }}
                className="rounded-xl bg-white p-5 text-left shadow hover:bg-amber-50"
              >
                <h3 className="text-xl font-bold">{team.name}</h3>

                <p className="text-gray-500">{team.pokemons.length} / 6 Pokémon</p>

                <div className="mt-3 flex flex-wrap gap-2">
                  {team.pokemons.map(function (pokemon) {
                    return <img key={pokemon.id} src={pokemon.sprites.front_default} alt={pokemon.name} className="w-16" />;
                  })}
                </div>
              </button>
            ))}
          </div>

          {selectedTeam !== null ? (
            <section className="mt-10">
              <h2 className="mb-4 text-xl font-bold">Escolhe o primeiro Pokémon</h2>

              <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
                {selectedTeam.pokemons.map((pokemon) => (
                  <button
                    key={pokemon.id}
                    onClick={function () {
                      setFirstPokemon(pokemon);
                    }}
                    className={`rounded-xl bg-white p-4 text-center shadow hover:bg-amber-50 ${isSelected(pokemon) ? "ring-4 ring-amber-400" : ""}`}
                  >
                    <img src={pokemon.sprites.front_default} alt={pokemon.name} className="mx-auto w-24" />

                    <p className="font-bold capitalize">{pokemon.name}</p>

                    {isSelected(pokemon) ? <p className="mt-2 text-sm font-bold text-amber-600">Primeiro Pokémon</p> : null}
                  </button>
                ))}
              </div>

              <button onClick={getOpponent} className="mt-6 rounded-xl bg-gray-800 px-6 py-3 text-white hover:bg-gray-700">
                Encontrar adversário
              </button>

              {opponentTeam.length > 0 ? (
                <div className="mt-10">
                  <h2 className="mb-4 text-xl font-bold">Equipa adversária</h2>

                  <div className="grid grid-cols-2 gap-4 md:grid-cols-5">
                    {opponentTeam.map(function (pokemon) {
                      return (
                        <div key={pokemon.id} className="rounded-xl bg-white p-4 text-center shadow">
                          <img src={pokemon.sprites.front_default} alt={pokemon.name} className="mx-auto w-24" />

                          <p className="font-bold capitalize">{pokemon.name}</p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : null}
              <button
                onClick={function () {
                  const index = selectedTeam.pokemons.findIndex(function (pokemon) {
                    return pokemon.id === firstPokemon.id;
                  });

                  setPlayerIndex(index);
                  setBattleStarted(true);
                }}
                disabled={firstPokemon === null || opponentTeam.length === 0}
                className="mt-8 rounded-xl bg-red-500 px-8 py-3 font-bold text-white hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Start Battle
              </button>
            </section>
          ) : null}
        </div>
      ) : (
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-8 text-center text-3xl font-bold">Pokémon Battle</h1>

          <div className="rounded-2xl bg-sky-100 p-6 shadow-lg">
            {/* mostra o adversario */}
            <div className="mb-10 flex items-center justify-between">
              <div className="w-1/2 rounded-xl bg-white p-4 shadow">
                <h2 className="text-xl font-bold capitalize">{opponentTeam[opponentIndex].name}</h2>

                <p className="mb-2 text-sm font-bold">HP: {opponentHP} / 100</p>

                <div className="h-4 overflow-hidden rounded-full bg-gray-300">
                  <div className="h-full rounded-full bg-green-500" style={{ width: opponentHP + "%" }}></div>
                </div>
              </div>

              <img src={opponentTeam[opponentIndex].sprites.front_default} alt={opponentTeam[opponentIndex].name} className="w-40" />
            </div>

            {/* mostra o teu pokemon */}
            <div className="mt-10 flex items-center justify-between">
              <img src={selectedTeam.pokemons[playerIndex].sprites.back_default} alt={selectedTeam.pokemons[playerIndex].name} className="w-40" />

              <div className="w-1/2 rounded-xl bg-white p-4 shadow">
                <h2 className="text-xl font-bold capitalize">{selectedTeam.pokemons[playerIndex].name}</h2>

                <p className="mb-2 text-sm font-bold">HP: {teamHP[playerIndex]} / 100</p>

                <div className="h-4 overflow-hidden rounded-full bg-gray-300">
                  <div className="h-full rounded-full bg-green-500" style={{ width: teamHP[playerIndex] + "%" }}></div>
                </div>
              </div>
            </div>
            {/* permite trocar de pokemon */}
            <div className="mt-8 rounded-xl bg-white p-5 shadow">
              <h2 className="mb-4 text-xl font-bold">A tua equipa</h2>

              <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
                {selectedTeam.pokemons.map(function (pokemon, index) {
                  return (
                    <button
                      key={pokemon.id}
                      onClick={function () {
                        switchPokemon(index);
                      }}
                      disabled={index === playerIndex || battleFinished || teamHP[index] === 0}
                      className="rounded-xl border p-3 text-center hover:bg-amber-50 disabled:opacity-40"
                    >
                      <img src={pokemon.sprites.front_default} alt={pokemon.name} className="mx-auto w-20" />

                      <p className="text-sm font-bold capitalize">{pokemon.name}</p>

                      {index === playerIndex ? <p className="mt-1 text-xs font-bold text-amber-600">Em combate</p> : null}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
          <button
            onClick={attack}
            disabled={teamHP[playerIndex] === 0 || battleFinished}
            className="mt-8 rounded-xl bg-red-500 px-8 py-3 font-bold text-white hover:bg-red-600 disabled:opacity-40"
          >
            Atacar
          </button>
          {battleFinished === true ? <h2 className="mt-6 text-2xl font-bold text-green-600">Vitória! Derrotaste toda a equipa adversária!</h2> : null}
          {teamHP[playerIndex] === 0 ? <h2 className="mt-6 text-2xl font-bold text-red-600">Derrota! O teu Pokémon foi derrotado!</h2> : null}
          <button onClick={resetBattle} className="mt-8 rounded-xl bg-gray-800 px-6 py-3 text-white hover:bg-gray-700">
            Sair da batalha
          </button>
        </div>
      )}
    </main>
  );
}

export default Arena;
