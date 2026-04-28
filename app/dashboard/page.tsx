"use client";

import { useEffect, useState } from "react";
import { getSocket } from "@/lib/socket";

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
  });
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const socket = getSocket();

    socket.on("connect", () => setConnected(true));
    socket.on("disconnect", () => setConnected(false));
    socket.on("update", setData);

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("update");
    };
  }, []);

  const update = () => {
    const socket = getSocket();
    socket.emit("setState", data);
  };

  return (
    <div className="p-10 space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div
          className={`px-3 py-1 ${connected ? "bg-green-500" : "bg-red-500"} text-white text-sm`}
        >
          {connected ? "Connecté" : "Déconnecté"}
        </div>
      </div>

      <div className="space-y-2">
        <input
          className="border p-2 w-full"
          value={data.teamA}
          onChange={(e) => setData({ ...data, teamA: e.target.value })}
          placeholder="Team A"
        />

        <input
          type="checkbox"
          id="score"
          checked={data.score}
          onChange={(e) => setData({ ...data, score: e.target.checked })}
        />
        <label htmlFor="score">Score</label>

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
          className="bg-blue-500 text-white px-4 py-2 w-full disabled:bg-gray-400 active:bg-blue-600 hover:cursor-pointer"
          onClick={update}
          disabled={!connected}
        >
          Mettre à jour
        </button>
      </div>
    </div>
  );
}
