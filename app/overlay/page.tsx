"use client";

import { useEffect, useState } from "react";
import { getSocket } from "@/lib/socket";
import { Bitcount_Single } from "next/font/google";

const bitcountSingle = Bitcount_Single({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function Overlay() {
  const [data, setData] = useState({
    teamA: "",
    scoreA: 0,
    teamB: "",
    scoreB: 0,
    bo3: false,
    score: false,
    game: "",
    bracket: "",
  });

  useEffect(() => {
    const socket = getSocket();

    socket.on("update", setData);

    return () => socket.off("update");
  }, []);

  return (
    <div className="w-screen h-screen bg-transparent text-white flex flex-col items-center justify-between">
      <div className="flex flex-col items-center">
        <div className=" bg-[#DDF849] w-72 h-4 text-center mt-3"></div>
        <div
          className={
            bitcountSingle.className +
            " text-lg text-black absolute text-center mt-2 w-48"
          }
        >
          <span className="font-thin">COD'LAN</span>
        </div>
        {data.score ? (
          <div
            className="bg-[#191916] w-72 font-gt flex p-1 justify-center items-center gap-2 mt-2 pt-2"
            style={{
              backgroundImage: "url('/bg.png')",
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            {data.bo3 ? (
              <div className="flex flex-col justify-between h-8 px-2">
                <div className="bg-white/40 w-2 h-2"></div>
                <div className="bg-white/40 w-2 h-2"></div>
                <div className="bg-white/40 w-2 h-2"></div>
              </div>
            ) : null}
            <div className="text-3xl font mr-1">{data.scoreA}</div>
            <div className="flex flex-col items-center">
              <div className="text-xs">Round 7</div>
              <div className="text-sm">1:19</div>
            </div>
            <div className="text-3xl font mr-1">{data.scoreB}</div>
            {data.bo3 ? (
              <div className="flex flex-col justify-between h-8 px-2">
                <div className="bg-white/40 w-2 h-2"></div>
                <div className="bg-white/40 w-2 h-2"></div>
                <div className="bg-white/40 w-2 h-2"></div>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
      <div className="bg-[#ddf849] w-full text-[#191916] flex justify-between px-5 font-gt font-light text-xs pt-1">
        <div>{data.game}</div>
        <div>{data.bracket}</div>
      </div>
    </div>
  );
}
