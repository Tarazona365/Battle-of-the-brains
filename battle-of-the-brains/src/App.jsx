import React, { useState, useEffect } from 'react';

const categories = ['Science', 'Geography', 'Sports', 'Music'];
const values = [100, 200, 300, 400, 500, 600, 700];

const sampleQuestions = {
  Science: [
    { q: 'What planet is known as the Red Planet?', a: 'Mars' },
    { q: 'What is the chemical symbol for water?', a: 'H2O' },
    { q: 'What gas do plants absorb from the atmosphere?', a: 'Carbon dioxide' },
    { q: 'What force keeps us on the ground?', a: 'Gravity' },
    { q: 'What is the center of an atom called?', a: 'Nucleus' },
    { q: 'What is the process by which plants make food?', a: 'Photosynthesis' },
    { q: 'What is the speed of light in a vacuum (approx km/s)?', a: '300000' },
  ],
  Geography: [
    { q: 'What is the largest ocean on Earth?', a: 'Pacific Ocean' },
    { q: 'What is the capital of France?', a: 'Paris' },
    { q: 'Which country has the largest population?', a: 'China' },
    { q: 'What river runs through Egypt?', a: 'Nile' },
    { q: 'Which continent is Australia part of?', a: 'Oceania' },
    { q: 'Mount Everest is part of which mountain range?', a: 'Himalayas' },
    { q: 'Which US state is the Grand Canyon located in?', a: 'Arizona' },
  ],
  Sports: [
    { q: 'How many players are on a football (soccer) team on the field?', a: '11' },
    { q: 'In which sport is the term “home run” used?', a: 'Baseball' },
    { q: 'What sport uses a puck?', a: 'Ice hockey' },
    { q: 'How long is an Olympic swimming pool (meters)?', a: '50' },
    { q: 'Which country won the FIFA World Cup in 2018?', a: 'France' },
    { q: 'What sport is known as the “king of sports”?', a: 'Soccer' },
    { q: 'How many points is a touchdown worth in American football?', a: '6' },
  ],
  Music: [
    { q: 'Who is known as the “King of Pop”?', a: 'Michael Jackson' },
    { q: 'How many strings does a standard guitar have?', a: '6' },
    { q: 'What musical symbol indicates a note’s pitch?', a: 'Clef' },
    { q: 'Which instrument has keys, pedals and strings?', a: 'Piano' },
    { q: 'What term describes the speed of music?', a: 'Tempo' },
    { q: 'Who composed the Fifth Symphony?', a: 'Beethoven' },
    { q: 'What musical genre did Elvis Presley popularize?', a: 'Rock and roll' },
  ],
};

export default function App() {
  const [board, setBoard] = useState(() => {
    const b = {};
    categories.forEach(cat => (b[cat] = values.map((v, i) => ({ value: v, active: true, q: sampleQuestions[cat][i].q, a: sampleQuestions[cat][i].a }))));
    return b;
  });
  const [teams, setTeams] = useState([{ name: 'Team 1', score: 0 }, { name: 'Team 2', score: 0 }]);
  const [currentTeam, setCurrentTeam] = useState(0);
  const [revealed, setRevealed] = useState(null);
  const [timer, setTimer] = useState(25);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (running && timer > 0) {
      const id = setTimeout(() => setTimer(t => t - 1), 1000);
      return () => clearTimeout(id);
    }
    if (running && timer === 0) {
      setRunning(false);
    }
  }, [running, timer]);

  function chooseTile(catIdx, valIdx) {
    const cat = categories[catIdx];
    const tile = board[cat][valIdx];
    if (!tile.active) return;
    setRevealed({ cat, valIdx, tile });
    setTimer(25);
    setRunning(true);
  }

  function submitAnswer(correct) {
    if (!revealed) return;
    const { cat, valIdx, tile } = revealed;
    const point = tile.value;
    const newBoard = { ...board };
    const newTeams = [...teams];
    const team = newTeams[currentTeam];
    team.score += correct ? point : -point;
    newBoard[cat][valIdx] = { ...tile, active: false };
    setTeams(newTeams);
    setBoard(newBoard);
    setRevealed(null);
    setRunning(false);
    setCurrentTeam((currentTeam + 1) % teams.length);
  }

  return (
    <div className="p-6 font-sans bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold mb-4 text-center">Battle of the Brains</h1>
      <div className="flex gap-6 justify-center">
        <div className="grid grid-cols-4 gap-2">
          {categories.map((cat, ci) => (
            <div key={cat} className="text-center">
              <h2 className="text-xl font-semibold mb-2">{cat}</h2>
              {board[cat].map((tile, vi) => (
                <button
                  key={vi}
                  disabled={!tile.active || revealed}
                  onClick={() => chooseTile(ci, vi)}
                  className={`w-32 h-14 m-1 rounded shadow text-lg font-bold transition ${tile.active ? 'bg-blue-200 hover:bg-blue-300' : 'bg-gray-300'}`}
                >
                  {tile.active ? tile.value : '—'}
                </button>
              ))}
            </div>
          ))}
        </div>
        <div className="ml-6">
          <h3 className="text-xl mb-2 font-semibold">Teams</h3>
          {teams.map((t, i) => (
            <div key={t.name} className={`p-2 mb-1 rounded ${i === currentTeam ? 'bg-yellow-200' : 'bg-white'}`}>
              <strong>{t.name}</strong>: {t.score}
            </div>
          ))}
          <div className="mt-4 flex gap-2">
            <button className="bg-green-200 px-2 py-1 rounded" onClick={() => setTeams([...teams, { name: `Team ${teams.length + 1}`, score: 0 }])}>Add Team</button>
            <button className="bg-red-200 px-2 py-1 rounded" onClick={() => setTeams(teams.slice(0, -1))}>Remove Team</button>
          </div>
        </div>
      </div>

      {revealed && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
          <div className="bg-white p-6 rounded shadow-lg w-1/2 text-center">
            <h2 className="text-lg mb-2 font-semibold">{revealed.tile.value} Points - {revealed.cat}</h2>
            <p className="mb-4 text-lg">{revealed.tile.q}</p>
            <div className="mb-4">⏱️ Time: {timer}s</div>
            <div className="flex justify-center gap-4">
              <button className="bg-green-300 px-4 py-2 rounded" onClick={() => submitAnswer(true)}>Correct</button>
              <button className="bg-red-300 px-4 py-2 rounded" onClick={() => submitAnswer(false)}>Wrong</button>
              <button className="bg-gray-300 px-4 py-2 rounded" onClick={() => { setRunning(false); setRevealed(null); setCurrentTeam((currentTeam + 1) % teams.length); }}>Pass</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}