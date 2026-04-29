import React from 'react';

interface Match {
  id: string;
  team1: string;
  team2: string;
  score1?: number;
  score2?: number;
  winner?: string;
}

interface BracketProps {
  matches: {
    round16?: Match[];
    round8: Match[];
    round4: Match[];
    round2: Match[];
    final: Match;
  };
}

const Bracket: React.FC<BracketProps> = ({ matches }) => {
  const MatchCard = ({ match }: { match: Match }) => (
    <div className="bg-[#ddf849] text-black shadow-md p-4 w-64">
      <div className={`flex justify-between items-center py-2 px-3 ${match.winner === match.team1 ? 'bg-[#2207B6] text-white font-bold' : 'bg-white text-black'}`}>
        <span className="text-sm">{match.team1}</span>
        {match.score1 !== undefined && <span className="text-sm font-bold">{match.score1}</span>}
      </div>
      <div className={`flex justify-between items-center py-2 px-3 mt-2 ${match.winner === match.team2 ? 'bg-[#2207B6] text-white font-bold' : 'bg-white text-black'}`}>
        <span className="text-sm">{match.team2}</span>
        {match.score2 !== undefined && <span className="text-sm font-bold">{match.score2}</span>}
      </div>
    </div>
  );

  return (
    <div className="w-full overflow-x-auto p-6">
      <div className="flex gap-12 min-w-max text-white">
        {/* 1/8 de finale (16 équipes) */}
        {matches.round16 && (
          <div className="flex flex-col gap-4">
            <h3 className="font-gt text-xl text-center mb-4">1/8 de finale</h3>
            {matches.round16.map((match) => (
              <MatchCard key={match.id} match={match} />
            ))}
          </div>
        )}

        {/* Quarts de finale (8 équipes) */}
        <div className="flex flex-col gap-4 justify-around">
          <h3 className="font-gt text-xl text-center mb-4">Quarts</h3>
          {matches.round8.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>

        {/* Demi-finales (4 équipes) */}
        <div className="flex flex-col gap-4 justify-around">
          <h3 className="font-gt text-xl text-center mb-4">Demi-finales</h3>
          {matches.round4.map((match) => (
            <MatchCard key={match.id} match={match} />
          ))}
        </div>

        {/* Finale (2 équipes) */}
        <div className="flex flex-col justify-center">
          <h3 className="font-gt text-xl text-center mb-4">Finale</h3>
          <MatchCard match={matches.final} />
        </div>
      </div>
    </div>
  );
};

export default Bracket;