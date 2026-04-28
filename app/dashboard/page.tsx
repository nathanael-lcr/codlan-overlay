"use client";

import { useEffect, useState } from "react";
import { getSocket } from "@/lib/socket";

export default function Dashboard() {
  const [data, setData] = useState({
    scoreA: 0,
    scoreB: 0,
    teamA: "",
    teamB: ""
  });

  useEffect(() => {
    fetch("/api/socket");

    const socket = getSocket();

    socket.on("update", setData);

    return () => socket.off("update");
  }, []);

  const update = () => {
    const socket = getSocket();
    socket.emit("setState", data);
  };

  return (
    <div className="p-10 space-y-4">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <input
        className="border p-2"
        value={data.teamA}
        onChange={(e) => setData({ ...data, teamA: e.target.value })}
        placeholder="Team A"
      />

      <input
        className="border p-2"
        value={data.teamB}
        onChange={(e) => setData({ ...data, teamB: e.target.value })}
        placeholder="Team B"
      />

      <input
        type="number"
        className="border p-2"
        value={data.scoreA}
        onChange={(e) => setData({ ...data, scoreA: +e.target.value })}
      />

      <input
        type="number"
        className="border p-2"
        value={data.scoreB}
        onChange={(e) => setData({ ...data, scoreB: +e.target.value })}
      />

      <button
        className="bg-blue-500 text-white px-4 py-2"
        onClick={update}
      >
        Update
      </button>
    </div>
  );
}