import axios from "axios";

export const api = axios.create({
  baseURL: "https://pokeapi.co/api/v2",
});

// Implement getPokemonList(page, pageSize) -> Hitting endpoint: /pokemon?limit={pageSize}&offset={offset}
export const getPokemonList = async (page: number, pageSize: number) => {
// supaya bisa pindah halaman
  const offset = page * pageSize;
  const response = await api.get(`/pokemon?limit=${pageSize}&offset=${offset}`);
  // ngembaliin data mentah (detail pokemonnya)
  return response.data;
};

// Implement getPokemonDetail(nameOrId) -> Hitting endpoint: /pokemon/{id|name}
export const getPokemonDetail = async (nameOrId: string | number) => {
  const response = await api.get(`/pokemon/${nameOrId}`);
  return response.data;
};