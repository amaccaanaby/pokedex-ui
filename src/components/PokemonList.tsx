import Header from "./Header";
import PokemonCard from "./PokemonCard";
import Pagination from "./Pagination";
import { useState } from "react";
import { usePokemonData } from "../hooks/usePokemon";


function PokemonList() {
    const [currentPage, setCurrentPage] = useState(0);

    const { data, isLoading } = usePokemonData(currentPage);

    if (isLoading) return <div>Loading...</div>;

    return (
        <div className="min-h-screen p-6 flex flex-col gap-8 font-mono">

            <Header currentPage={currentPage} />

            <PokemonCard pokemonList={data} />

            <Pagination 
                page={currentPage} 
                setPage={setCurrentPage} 
                data={{ count: 1302 }} // Total Pokemon dari API
            />

        </div>

        
        
    );
}

export default PokemonList;