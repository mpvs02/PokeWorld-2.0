// mostra o historico de batalhas
function History({ battleHistory }) {
  return (
    <main className="p-8">
      <h1 className="mb-8 text-3xl font-bold">Histórico de batalhas</h1>

      {battleHistory.length === 0 ? (
        <div className="mt-16 text-center">
          <h2 className="text-xl font-bold">Ainda não tens batalhas registadas!</h2>

          <p className="mt-2 text-gray-500">Vai à Arena e começa a tua primeira batalha.</p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {battleHistory.map(function (battle) {
            return (
              <div key={battle.id} className="rounded-xl bg-white p-5 shadow">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-bold">{battle.team} vs Equipa adversária</h2>

                  <span className={battle.result === "Vitória" ? "font-bold text-green-600" : "font-bold text-red-600"}>{battle.result}</span>
                </div>

                <p className="mt-2 text-sm text-gray-500">{battle.date}</p>

                <div className="mt-4">
                  <p className="mb-2 font-bold">Pokémon adversários:</p>

                  <p className="capitalize text-gray-600">{battle.opponent.join(", ")}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </main>
  );
}

export default History;
