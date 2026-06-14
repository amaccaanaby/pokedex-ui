import type { Pokemon } from "../types/pokemon";

interface PokemonCardProps {
    pokemonList: Pokemon[] | undefined;
}

function PokemonCard({ pokemonList }: PokemonCardProps){

    const typeColors: Record<string, string> = {
        grass: "bg-green-400",
        fire: "bg-orange-400",
        water: "bg-blue-300",
        poison: "bg-purple-600",
        electric: "bg-blue-600",
        bug: "bg-green-700"
    };


    return(

        <>
            {/* pokemon card */}
            <div className="flex-full">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

                    {pokemonList?.map((pokemon) => {
                        console.log(pokemon.sprites.front_default)
                        return(
                            <div className="relative group border w-full aspect-square bg-white flex flex-col gap-4">
                                <div className="absolute inset-0 translate-x-2 translate-y-2 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform border bg-yellow-300 z-[-10]"></div>

                                {/* header atasnya */}
                                <div className="flex justify-between border-b h-8 items-center px-2 bg-yellow-50">
                                    <span className="font-bold text-xs">#{String(pokemon.id).padStart(3, '0')}</span>

                                    {/* ini untuk typenya */}
                                    <div className="flex flex-row gap-1">
                                        {pokemon.types.map((t) => (
                                            <span key={t.type.name} 
                                            className={`border border-black text-[10px] font-bold uppercase text-white 
                                            ${typeColors[t.type.name] || 'bg-gray-400'}`}>
                                            {t.type.name}
                                            </span> 
                                        ))}
                                    </div>
                                </div>

                                {/* gambar pokemonnya */}
                                <div className="flex items-center justify-center">
                                    <img src={pokemon.sprites.front_default} className="w-30 h-30"></img>
                                </div>

                                {/* nama pokemonnya */}
                                <div className="font-bold flex justify-center">
                                    <p>{pokemon.name}</p>
                                </div>

                                {/* H dan W pokemonnya */}
                                <div className="flex items-center justify-center">
                                    <span>H: {pokemon.height / 10}m W:{pokemon.weight / 10}kg</span>
                                </div>

                                {/* ini stats nya */}
                                <div className="m-4">
                                    {pokemon.stats.slice(0, 3).map((s:any) => (
                                        <div key={s.stat.name} className="text-xs flex flex-row items-center gap-2 text-left">

                                            {/* nama statnya */}
                                            {/* HP */}
                                            <span>{s.stat.name === 'special-attack' ? 'SP.ATK' : s.stat.name}</span>

                                            {/* bar hitamnya */}
                                            <div className="border-black bg-gray-300 h-2 w-full">
                                                <div className="h-full bg-black flex-1" style={{ width: `${Math.min(s.base_stat, 100)}%` }}></div>
                                            </div>
                                            <span className="w-6 text-right">{s.base_stat}</span>
                                        </div>
                                    ))}
                                </div>

                            </div>
                        )
                    })}

                </div>
            </div>
        </>
    )
}

export default PokemonCard;