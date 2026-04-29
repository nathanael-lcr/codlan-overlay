import React from 'react';
import { Bitcount_Single } from "next/font/google";

const bitcountSingle = Bitcount_Single({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

interface Team {
  name: string;
  won: number;
  drawn: number;
  lost: number;
  points: number;
}

interface ClassementProps {
  teams: Team[];
  title?: string;
}

const Classement: React.FC<ClassementProps> = ({ teams, title = "Classement" }) => {

  const sortedTeams = [...teams].sort((a, b) => b.points - a.points);

  return (
    <div className="w-full rounded-lg shadow-lg p-6 py-24">
      <h2 className="font-gt text-4xl mb-6 text-white font-extralight">{title}</h2>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className={bitcountSingle.className + " text-black uppercase text-sm"}>
            <tr className="bg-[#ddf849] border-b-2 border-gray-300">
              <th className="text-left p-3 font-semibold text-sm">#</th>
              <th className="text-left p-3 font-semibold text-sm">Équipe</th>
              <th className="text-center p-3 font-semibold text-sm">Points</th>
              <th className="text-center p-3 font-semibold text-sm">Manches Gagnées</th>
              <th className="text-center p-3 font-semibold text-sm">Matchs Nuls</th>
              <th className="text-center p-3 font-semibold text-sm">Matchs Perdus</th>
            </tr>
          </thead>
          <tbody className='text-white'>
            {sortedTeams.map((team, index) => (
              <tr 
                key={index} 
                className={`border-b border-gray-200 ${
                  index < 4 ? 'bg-green-600/10' : index >= sortedTeams.length - 3 ? 'bg-red-600/10' : ''
                }`}
              >
                <td className={bitcountSingle.className + " p-3 font-semibold"}>{index+1}</td>
                <td className="p-3 font-medium">{team.name}</td>
                <td className="text-center p-3 text-gray-600">{team.points}</td>
                <td className="text-center p-3 text-green-600 font-medium">{team.won}</td>
                <td className="text-center p-3 text-gray-600">{team.drawn}</td>
                <td className="text-center p-3 text-red-600 font-medium">{team.lost}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Classement;