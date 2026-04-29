"use client";

import { useEffect, useState } from "react";
import { getSocket } from "@/lib/socket";
import { Bitcount_Single } from "next/font/google";
import Marquee from "react-fast-marquee";
import Classement from "@/components/Classement";
import Bracket from "@/components/Bracket";
import { AnimatePresence, motion } from "framer-motion";

const bitcountSingle = Bitcount_Single({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

interface Team {
  rank: number;
  name: string;
  won: number;
  drawn: number;
  lost: number;
  points: number;
}

export default function Brackets() {
  const [data, setData] = useState({
    teamA: "",
    scoreA: 0,
    teamB: "",
    scoreB: 0,
    bo3: false,
    score: false,
    game: "",
    bracket: "",
    showType: false,
    teams: [] as Team[],
  });

  const bracketData = {
    round8: [
      {
        id: "q1",
        team1: "PSG",
        team2: "Lyon",
        score1: 3,
        score2: 1,
        winner: "PSG",
      },
      {
        id: "q2",
        team1: "Marseille",
        team2: "Monaco",
        score1: 2,
        score2: 2,
        winner: "Monaco",
      },
      {
        id: "q3",
        team1: "Lille",
        team2: "Rennes",
        score1: 1,
        score2: 0,
        winner: "Lille",
      },
      {
        id: "q4",
        team1: "Nice",
        team2: "Lens",
        score1: 2,
        score2: 3,
        winner: "Lens",
      },
    ],
    round4: [
      {
        id: "s1",
        team1: "PSG",
        team2: "Monaco",
        score1: 4,
        score2: 2,
        winner: "PSG",
      },
      {
        id: "s2",
        team1: "Lille",
        team2: "Lens",
        score1: 1,
        score2: 1,
        winner: "Lens",
      },
    ],
    round2: [{ id: "f1", team1: "PSG", team2: "Lens" }],
    final: { id: "final", team1: "PSG", team2: "Lens" },
  };

  // Données exemple pour le classement
  const classementData = [
    {
      rank: 1,
      name: "PSG",
      played: 20,
      won: 15,
      drawn: 3,
      lost: 2,
      goalsFor: 48,
      goalsAgainst: 15,
      goalDifference: 33,
      points: 48,
    },
    {
      rank: 2,
      name: "Marseille",
      played: 20,
      won: 13,
      drawn: 4,
      lost: 3,
      goalsFor: 41,
      goalsAgainst: 20,
      goalDifference: 21,
      points: 43,
    },
    {
      rank: 3,
      name: "Monaco",
      played: 20,
      won: 12,
      drawn: 5,
      lost: 3,
      goalsFor: 38,
      goalsAgainst: 22,
      goalDifference: 16,
      points: 41,
    },
    {
      rank: 4,
      name: "Lille",
      played: 20,
      won: 11,
      drawn: 6,
      lost: 3,
      goalsFor: 35,
      goalsAgainst: 21,
      goalDifference: 14,
      points: 39,
    },
    {
      rank: 5,
      name: "Lens",
      played: 20,
      won: 10,
      drawn: 5,
      lost: 5,
      goalsFor: 32,
      goalsAgainst: 24,
      goalDifference: 8,
      points: 35,
    },
    {
      rank: 6,
      name: "Lyon",
      played: 20,
      won: 9,
      drawn: 6,
      lost: 5,
      goalsFor: 30,
      goalsAgainst: 25,
      goalDifference: 5,
      points: 33,
    },
    {
      rank: 7,
      name: "Strasbourg",
      played: 20,
      won: 7,
      drawn: 6,
      lost: 7,
      goalsFor: 24,
      goalsAgainst: 27,
      goalDifference: -3,
      points: 27,
    },
    {
      rank: 8,
      name: "Toulouse",
      played: 20,
      won: 6,
      drawn: 7,
      lost: 7,
      goalsFor: 22,
      goalsAgainst: 26,
      goalDifference: -4,
      points: 25,
    },
    {
      rank: 9,
      name: "Nantes",
      played: 20,
      won: 5,
      drawn: 8,
      lost: 7,
      goalsFor: 20,
      goalsAgainst: 28,
      goalDifference: -8,
      points: 23,
    },
    {
      rank: 10,
      name: "Montpellier",
      played: 20,
      won: 5,
      drawn: 7,
      lost: 8,
      goalsFor: 19,
      goalsAgainst: 29,
      goalDifference: -10,
      points: 22,
    },
  ];

  useEffect(() => {
    const socket = getSocket();

    socket.on("update", setData);

    return () => socket.off("update");
  }, []);

  return (
    <div
      className="w-screen h-screen bg-[#191916] text-black flex items-center justify-start"
      style={{
        backgroundImage: "url('/bg.png')",
        backgroundSize: "50%",
        backgroundPosition: "center",
      }}
    >
      <div className="h-full flex justify-left items-center w-full">
        <div className="flex h-full">
          <div className="bg-[#ddf849] h-full w-24 flex items-start justify-center">
            <span
              className="font-gt text-6xl mt-5"
              style={{ writingMode: "vertical-rl" }}
            >
              Résultats
            </span>
          </div>
          <div className="bg-[#2207B6] h-full w-10 overflow-hidden flex justify-center">
            <div
              className={
                bitcountSingle.className +
                " flex flex-col text-white text-xl font-thin text-center"
              }
            >
              <Marquee
                className="h-full"
                direction="up"
                autoFill={true}
                speed={50}
                gradient={false}
              >
                <div>
                  <span className="rotate-90 mx-10 inline-block whitespace-nowrap">
                    Classement
                  </span>
                </div>
              </Marquee>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {data.showType ? (
            <motion.section
              key="bracket"
              className="ml-10"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.5 }}
            >
              <Bracket matches={bracketData} />
            </motion.section>
          ) : (
            <motion.section
              key="classement"
              className="ml-10"
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 100 }}
              transition={{ duration: 0.5 }}
            >
              <Classement teams={data.teams} title="Classement équipes" />
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
