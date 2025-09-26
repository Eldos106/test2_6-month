import axios from "axios";

export const fetchPokemons = async (offset = 0, limit = 20) => {
  const res = await axios.get(`https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`);
  const pokemons = await Promise.all(
    res.data.results.map(async (p) => {
      const details = await axios.get(p.url);
      return details.data;
    })
  );
  return pokemons;
};
