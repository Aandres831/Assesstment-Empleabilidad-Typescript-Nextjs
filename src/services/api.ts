export async function getCharacters() {
  const response = await fetch("https://rickandmortyapi.com/api/character");
  
  if (!response.ok) {
    throw new Error(`Error fetching characters: ${response.statusText}`);
  }

  const data = await response.json();
  return data.results;
}
