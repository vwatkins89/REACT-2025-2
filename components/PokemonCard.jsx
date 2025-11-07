import React from 'react';

const typeColors = {
  normal: 'bg-gray-400',
  fire: 'bg-red-500',
  water: 'bg-blue-500',
  electric: 'bg-yellow-400',
  grass: 'bg-green-500',
  ice: 'bg-cyan-300 text-gray-800',
  fighting: 'bg-orange-700',
  poison: 'bg-purple-600',
  ground: 'bg-yellow-600',
  flying: 'bg-indigo-400',
  psychic: 'bg-pink-500',
  bug: 'bg-lime-500',
  rock: 'bg-yellow-700',
  ghost: 'bg-indigo-800',
  dragon: 'bg-indigo-600',
  dark: 'bg-gray-700',
  steel: 'bg-gray-500',
  fairy: 'bg-pink-300 text-gray-800',
};

const StatBar = ({ stat }) => {
  const statPercentage = (stat.base_stat / 255) * 100;
  const statName = stat.stat.name.replace('special-', 'sp. ').replace('-', ' ');

  return (
    <div className="w-full">
      <div className="flex justify-between mb-1 text-sm">
        <span className="font-bold capitalize text-gray-300">{statName}</span>
        <span className="text-gray-400">{stat.base_stat}</span>
      </div>
      <div className="w-full bg-gray-700 rounded-full h-2.5">
        <div
          className="bg-indigo-500 h-2.5 rounded-full"
          style={{ width: `${statPercentage}%` }}
        ></div>
      </div>
    </div>
  );
};

const PokemonCard = ({ pokemon }) => {
  const artwork = pokemon.sprites.other['official-artwork'].front_default;

  return (
    <div className="bg-gray-800 rounded-xl shadow-2xl overflow-hidden animate-fade-in transition-transform duration-300 hover:scale-[1.02]">
      <div className="p-6 bg-gradient-to-br from-indigo-900/50 to-gray-800 flex justify-center items-center relative">
        <span className="absolute top-4 right-4 text-2xl font-bold text-gray-600">
          #{String(pokemon.id).padStart(3, '0')}
        </span>
        {artwork && (
          <img
            src={artwork}
            alt={pokemon.name}
            className="h-48 w-48 object-contain drop-shadow-lg"
          />
        )}
      </div>
      <div className="p-6">
        <h2 className="text-3xl font-bold capitalize text-center mb-2 text-white">
          {pokemon.name}
        </h2>
        <div className="flex justify-center gap-2 mb-6">
          {pokemon.types.map(({ type }) => (
            <span
              key={type.name}
              className={`px-3 py-1 text-sm font-semibold rounded-full ${
                typeColors[type.name] || 'bg-gray-500'
              } text-white`}
            >
              {type.name}
            </span>
          ))}
        </div>
        <h3 className="text-xl font-semibold mb-4 text-indigo-400 border-b-2 border-gray-700 pb-2">
          Base Stats
        </h3>
        <div className="space-y-4">
          {pokemon.stats.map((stat) => (
            <StatBar key={stat.stat.name} stat={stat} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PokemonCard;