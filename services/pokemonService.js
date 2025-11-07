const API_BASE_URL = 'https://pokeapi.co/api/v2/pokemon';

export const fetchPokemon = async (query) => {
  try {
    const response = await fetch(`${API_BASE_URL}/${query.toLowerCase()}`);

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error(`Pokémon "${query}" não encontrado. Verifique o nome ou ID.`);
      }
      throw new Error('Falha ao buscar dados do Pokémon. Tente novamente mais tarde.');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erro ao buscar Pokémon:', error);
    throw new Error('Não foi possível carregar os dados do Pokémon.');
  }
};