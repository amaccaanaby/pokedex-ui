import { useQuery } from '@tanstack/react-query';
import { getPokemonList, getPokemonDetail } from '../Lib/api';
import type { Pokemon } from '../types/pokemon';

export const usePokemonData = (page: number) => {
  return useQuery({
    queryKey: ['pokemons', page], // Query akan refresh tiap page berubah
    queryFn: async () => {
      // 1. Ambil list
      const listData = await getPokemonList(page, 12);
      
      // 2. Ambil detail untuk tiap item (sesuai docs flow)
      const details = await Promise.all(
        listData.results.map((p: any) => getPokemonDetail(p.name))
      );
      
      console.log("Cek hasil fetch detail:", details);

      return details as Pokemon[];
    },
  });
};