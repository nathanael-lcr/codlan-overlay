"use client";

import { useEffect, useState } from "react";
import { getSocket } from "@/lib/socket";

export default function Overlay() {
  const [data, setData] = useState({
    teamA: "",
    scoreA: 0,
    teamB: "",
    scoreB: 0,
  });

  useEffect(() => {
    fetch("/api/socket");

    const socket = getSocket();

    socket.on("update", setData);

    return () => socket.off("update");
  }, []);

  return (
    <div className="w-screen h-screen bg-transparent text-white flex items-start justify-between p-10">
      <div className="text-4xl font-bold">
        {data.teamA} - {data.scoreA}
      </div>
      <div className="text-4xl font-bold">
        {data.teamB} - {data.scoreB}
      </div>
    </div>
  );
}