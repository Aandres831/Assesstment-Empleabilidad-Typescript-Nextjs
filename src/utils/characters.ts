export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
}

/**
 * Calculates statistics for a list of characters.
 */
export const getCharacterStats = (characters: Character[]) => {
  return {
    total: characters.length,
    alive: characters.filter(c => c.status === 'Alive').length,
    dead: characters.filter(c => c.status === 'Dead').length,
    unknown: characters.filter(c => c.status === 'unknown').length,
  };
};

/**
 * Filters a list of characters based on name and status.
 */
export const filterCharacters = (
  characters: Character[],
  search: string,
  status: string
) => {
  return characters.filter(c => {
    const matchesName = c.name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = status === 'all' || c.status === status;
    return matchesName && matchesStatus;
  });
};

/**
 * Formats character info string.
 */
export const formatCharacterInfo = (species: string, status: string) => {
  return `${species} - ${status}`;
};
