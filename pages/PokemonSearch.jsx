import React, { useState, useCallback } from 'react';
import { Pokemon } from '../types';
import { fetchPokemon } from '../services/pokemonService';
import PokemonCard from '../components/PokemonCard';
import LoadingSpinner from '../components/LoadingSpinner';

const PokemonSearch = () => {
  const [query, setQuery] = useState('');
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = useCallback(async (e) => {
    e.preventDefault();
    if (!query) {
        setError("Por favor, digite um nome ou ID de Pokémon.");
        return;
    }
    setLoading(true);
    setPokemon(null);
    setError(null);

    try {
      const data = await fetchPokemon(query.toLowerCase().trim());
      setPokemon(data);
    } catch (err) {
      setError((err).message);
    } finally {
      setLoading(false);
    }
  }, [query]);

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-4xl font-extrabold text-white sm:text-5xl md:text-6xl">Banco de Dados Pokémon</h1>
        <p className="mt-3 max-w-md mx-auto text-base text-gray-400 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
          Procure seu Pokémon favorito pelo nome ou número da Pokédex Nacional.
        </p>
      </div>

      <form onSubmit={handleSearch} className="max-w-lg mx-auto flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="ex: Pikachu ou 25"
          className="flex-grow bg-gray-700 text-white placeholder-gray-400 border-2 border-gray-600 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-all"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-indigo-600 text-white font-bold py-3 px-6 rounded-lg hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed transition-colors duration-200 shadow-md"
        >
          {loading ? '...' : 'Pesquisar'}
        </button>
      </form>

      <div className="mt-8">
        {loading && <LoadingSpinner />}
        {error && <p className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">{error}</p>}
        {pokemon && <PokemonCard pokemon={pokemon} />}
      </div>
    </div>
  );
};

export default PokemonSearch;