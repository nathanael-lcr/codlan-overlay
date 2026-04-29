"use client";

import { useEffect, useState, useRef, use} from "react";
import { getSocket } from "@/lib/socket";

interface Team {
  name: string;
  won: number;
  drawn: number;
  lost: number;
  points: number;
}

export default function Dashboard() {
  const [data, setData] = useState({
    scoreA: 0,
    scoreB: 0,
    teamA: "",
    teamB: "",
    bo3: false,
    score: false,
    game: "",
    bracket: "",
    showType: true,
  });

  const [connected, setConnected] = useState(false);

  const initialTeamState = {
    name: "",
    won: 0,
    drawn: 0,
    lost: 0,
    points: 0,
  };

  const [team, setTeam] = useState<Team>(initialTeamState);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [teams, setTeams] = useState<Team[]>([]);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);

  useEffect(() => {
    const socket = getSocket();
    const savedTeams = localStorage.getItem("stream_teams");
    if (savedTeams) {
      setTeams(JSON.parse(savedTeams));
    }

    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));

    socket.on("update", (newState: any) => {
      setData(newState);
      if (newState.teams) {
        setTeams(newState.teams);
      }
    });

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("update");
    };
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setTeam((prev) => ({
      ...prev,
      [name]: name === "name" ? value : Number(value),
    }));
  };

  const handleTeamSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let newTeams = [...teams];

    if (editingIndex !== null) {
      // Modification d'une équipe existante
      newTeams[editingIndex] = team;
      setEditingIndex(null);
    } else {
      // Ajout d'une nouvelle équipe
      newTeams.push(team);
    }

    setTeams(newTeams);

    const socket = getSocket();
    socket.emit("setState", {
      ...data,
      teams: newTeams,
    });

    // Reset du formulaire
    setTeam(initialTeamState);
  };

  const handleEditTeam = (index: number) => {
    setTeam(teams[index]);
    setEditingIndex(index);
  };

  const handleDeleteTeam = (index: number) => {
    const newTeams = teams.filter((_, i) => i !== index);
    setTeams(newTeams);

    const socket = getSocket();
    socket.emit("setState", {
      ...data,
      teams: newTeams,
    });

    if (editingIndex === index) {
      setTeam(initialTeamState);
      setEditingIndex(null);
    }
  };

  useEffect(() => {
    localStorage.setItem("stream_teams", JSON.stringify(teams));
  }, [teams]);

  return (
    <div
      className="p-6 h-full"
    >
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div
          className={`px-3 py-1 ${connected ? "bg-green-500" : "bg-red-500"} text-white text-sm`}
        >
          {connected ? "Connecté" : "Déconnecté"}
        </div>
      </div>

      <div className="p-10 flex gap-10">
        {/* COLONNE GAUCHE : Match en cours */}
        <div className="w-1/2 space-y-4">
          <h2 className="text-xl font-semibold mb-4">Informations du Match</h2>
          <div className="space-y-2">
            <input
              className="border p-2 w-full"
              value={data.teamA}
              onChange={(e) => setData({ ...data, teamA: e.target.value })}
              placeholder="Team A"
            />

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="score"
                checked={data.score}
                onChange={(e) => setData({ ...data, score: e.target.checked })}
              />
              <label htmlFor="score">Afficher Score</label>
            </div>

            <input
              type="number"
              className="border p-2 w-full"
              value={data.scoreA}
              onChange={(e) => setData({ ...data, scoreA: +e.target.value })}
              placeholder="Score A"
            />

            <input
              className="border p-2 w-full"
              value={data.teamB}
              onChange={(e) => setData({ ...data, teamB: e.target.value })}
              placeholder="Team B"
            />

            <input
              type="number"
              className="border p-2 w-full"
              value={data.scoreB}
              onChange={(e) => setData({ ...data, scoreB: +e.target.value })}
              placeholder="Score B"
            />

            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                name="bo3"
                id="bo3"
                checked={data.bo3}
                onChange={(e) => setData({ ...data, bo3: e.target.checked })}
              />
              <label htmlFor="bo3">BO3</label>
            </div>

            <div className="flex gap-3">
              <input
                className="border p-2 w-full"
                value={data.game}
                onChange={(e) => setData({ ...data, game: e.target.value })}
                placeholder="Counter-Strike"
              />

              <input
                className="border p-2 w-full"
                value={data.bracket}
                onChange={(e) => setData({ ...data, bracket: e.target.value })}
                placeholder="Quart de finale"
              />
            </div>

            <button
              className="bg-[#2207B6] text-white px-4 py-2 w-full disabled:bg-gray-400 active:bg-blue-600 hover:cursor-pointer transition-colors"
              onClick={() => {
                const socket = getSocket();
                socket.emit("setState", { ...data, teams });
              }}
              disabled={!connected}
            >
              Mettre à jour le match
            </button>
          </div>

          <button
            className="bg-green-500 text-white px-4 mt-2 py-2 w-full disabled:bg-gray-400 active:bg-green-600 hover:cursor-pointer transition-colors"
            onClick={() => {
              const socket = getSocket();
              const newShowType = !data.showType;
              setData({ ...data, showType: newShowType });
              socket.emit("setState", {
                ...data,
                showType: newShowType,
                teams,
              });
            }}
            disabled={!connected}
          >
            {data.showType ? "Afficher le classement" : "Afficher le bracket"}
          </button>
        </div>

        {/* COLONNE DROITE : Gestion des équipes */}
        <div className="w-1/2 space-y-8">
          {/* Formulaire d'équipe */}
          <div>
            <h2 className="text-xl font-semibold mb-4">
              {editingIndex !== null
                ? "Modifier l'équipe"
                : "Ajouter une équipe"}
            </h2>
            <div className="flex flex-col gap-2">
              <input
                name="name"
                type="text"
                placeholder="Nom équipe"
                className="border border-gray-300 p-2"
                value={team.name}
                onChange={handleChange}
              />
              <div className="flex gap-2">
                <input
                  name="won"
                  type="number"
                  placeholder="Gagnés"
                  className="border border-gray-300 p-2 w-1/3"
                  value={team.won || ""}
                  onChange={handleChange}
                />
                <input
                  name="drawn"
                  type="number"
                  placeholder="Nuls"
                  className="border border-gray-300 p-2 w-1/3"
                  value={team.drawn || ""}
                  onChange={handleChange}
                />
                <input
                  name="lost"
                  type="number"
                  placeholder="Perdus"
                  className="border border-gray-300 p-2 w-1/3"
                  value={team.lost || ""}
                  onChange={handleChange}
                />
              </div>
              <input
                name="points"
                type="number"
                placeholder="Points"
                className="border border-gray-300 p-2"
                value={team.points || ""}
                onChange={handleChange}
              />

              <div className="flex gap-2">
                <button
                  onClick={handleTeamSubmit}
                  disabled={!connected}
                  className="bg-[#2207B6] text-white py-2 flex-1 hover:cursor-pointer active:bg-blue-600 disabled:bg-gray-400 transition-colors"
                >
                  {editingIndex !== null ? "Mettre à jour" : "Ajouter équipe"}
                </button>
                {editingIndex !== null && (
                  <button
                    onClick={() => {
                      setTeam(initialTeamState);
                      setEditingIndex(null);
                    }}
                    className="bg-gray-500 text-white py-2 px-4 hover:cursor-pointer active:bg-gray-600 transition-colors"
                  >
                    Annuler
                  </button>
                )}
              </div>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">
              Équipes ({teams.length})
            </h2>
            {teams.length === 0 ? (
              <p className="text-gray-500 italic">Aucune équipe enregistrée.</p>
            ) : (
              <div className="flex flex-col gap-2 max-h-100 overflow-y-auto pr-2">
                {teams.map((t, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 border"
                  >
                    <div>
                      <span className="font-semibold">{t.name}</span>
                      <div className="text-sm text-gray-600 mt-1">
                        {t.points} pts | {t.won}V - {t.drawn}N - {t.lost}D
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleEditTeam(index)}
                        className="bg-yellow-500 text-white px-3 py-1 text-sm hover:bg-yellow-600 transition-colors"
                      >
                        Éditer
                      </button>
                      <button
                        onClick={() => handleDeleteTeam(index)}
                        className="bg-red-500 text-white px-3 py-1 text-sm hover:bg-red-600 transition-colors"
                      >
                        Supprimer
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
