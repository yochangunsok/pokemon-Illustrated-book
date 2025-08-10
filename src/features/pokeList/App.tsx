import "./App.css";
import { useEffect, useState } from "react";
import { AreaNo, Pokemon } from "../../types/types";
import PokeCard from "./components/PokeCard";
import PokeAbstractCard from "./components/PokeAbstractCard";
import MenuComponent from "./components/MenuComponent";
import { POKEAREAS } from "../../constants/constants";
import { getPokemonLists } from "./api/getPokemonList";
import { useQuery } from "@tanstack/react-query";

const App = () => {
    const [pokemon, setPokemon] = useState<Pokemon | null>(null);
    const [pokemons, setPokemons] = useState<Pokemon[]>([]);
    const [targetArea, setTargetArea] = useState<AreaNo>("カントー");
    document.title = "pokemon Library";

    //ポケモン基本情報一覧取得
    const {
        data: pokemonList,
        isLoading,
        error,
    } = useQuery({
        queryKey: [targetArea],
        queryFn: () => getPokemonLists(targetArea),
        enabled: !!targetArea,
    });
    if (error) throw new Error("pokemon list was not found");

    useEffect(() => {
        if (!pokemonList) return;

        setPokemons(pokemonList);
        setPokemon(pokemonList[0]);
    }, [pokemonList]);

    //詳細ポケモンの表示変更
    const changeTargetPokemon = (id: number) => {
        setPokemon(pokemons && pokemons[id - POKEAREAS[targetArea].firstNo]);
        window.scroll({ top: 0, behavior: "smooth" });
    };

    //地方の切り替え
    const changeArea = (areaName: AreaNo) => {
        setTargetArea(areaName);
    };

    const LoadingComponent = () => (
        <div className="loading">
            <p style={{ fontSize: 20, fontWeight: "bold" }}>ロード中...</p>
        </div>
    );

    return (
        <>
            <h1>Pokemon Library</h1>

            {isLoading ? (
                <LoadingComponent />
            ) : (
                <>
                    {pokemon && pokemons && (
                        <>
                            <MenuComponent event={changeArea}></MenuComponent>
                            <PokeCard pokemon={pokemon}></PokeCard>
                        </>
                    )}

                    <div className="wrapper">
                        {pokemons?.map((poke) => (
                            <div
                                key={poke.id}
                                onClick={() => {
                                    changeTargetPokemon(poke.id);
                                }}
                                className="PokeCardWrapper"
                                style={{ width: "10%" }}
                            >
                                <PokeAbstractCard key={poke.id} pokemon={poke}></PokeAbstractCard>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </>
    );
};

export default App;
