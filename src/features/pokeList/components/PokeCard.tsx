import { Button, Card, CardActions, CardContent, Typography } from "@mui/material";
import { useState } from "react";
import { Pokemon, speciesType } from "../../../types/types";
import { useQuery } from "@tanstack/react-query";
import { STATNAME } from "../../../constants/constants";
import { getPokemonSpecie } from "../api/getPokemonSpecies";
import { extractionJpPokemonInfo, extractionJpSpecies } from "../utils/extractionJpSpecies";
import { getPokemonTypes } from "../api/getPokemonType";

type Props = {
    pokemon: Pokemon,
}

const PokeCard = ({ pokemon }: Props) => {
    const [isDisplay, setisDisplay] = useState<boolean>(false);

    const changeisDisplay = () => {
        setisDisplay(!isDisplay);
    }

    //ポケモンの説明取得
    const { data: pokemonSpecie, isLoading, error: pokemonSpecieError } = useQuery<speciesType>({
        queryKey: ["getPokemonSpecies", pokemon.id],
        queryFn: () => getPokemonSpecie(pokemon),
        enabled: !!pokemon
    });
    if (pokemonSpecieError) throw new Error("species was not found");

    //日本語のタイプ取得
    const { data: pokemonTypes, error: pokemonTypesError } = useQuery({
        queryKey: ["getPokemonType", pokemon.id],
        queryFn: () => getPokemonTypes(pokemon),
        enabled: !!pokemon
    });
    if (pokemonTypesError) throw new Error("jpType was not found");

    const jpSpecies = extractionJpSpecies(pokemonSpecie);
    const jpPokemonName = extractionJpPokemonInfo(pokemonSpecie);
    const jpPokemonType = pokemonTypes?.map(type => extractionJpPokemonInfo(type));

    return (
        <>
            {pokemon ?
                <Card sx={{ maxWidth: 350 }} style={{ margin: "auto", marginBottom: 50, marginTop: 50 }}>
                    <CardContent>
                        <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                            No.{pokemon.id}
                        </Typography>
                        <Typography variant="h5" component="div">
                            {jpPokemonName}
                        </Typography>
                        {jpPokemonType &&
                            <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>
                                タイプ
                                : {jpPokemonType[0]} {jpPokemonType[1]}
                            </Typography>
                        }
                        <div>
                            <img src={pokemon.sprites.front_default} width={140} height={140}></img>
                            <img src={pokemon.sprites.back_default} width={140} height={140}></img>
                        </div>
                    </CardContent>
                    <CardActions style={{ justifyContent: "center", paddingTop: 0 }}>
                        {!isDisplay ? (
                            <Button size="large" variant="text" onClick={changeisDisplay}>詳細</Button>
                        ) : (
                            <Typography component="div" sx={{ color: 'text.secondary', mb: 1.5 }}>
                                <div>
                                    <ul style={{ listStyle: "none", paddingLeft: 0 }}>
                                        {pokemon.stats.map(ele => {
                                            return <li key={ele.stat.name}>{STATNAME[ele.stat.name]} : {ele.base_stat}</li>
                                        }
                                        )}
                                    </ul>
                                </div>
                                {isLoading ? <p>取得中,,,</p> : jpSpecies && <div>{jpSpecies}</div>}
                                <Button size="large" variant="text" onClick={changeisDisplay}>閉じる</Button>
                            </Typography>
                        )}
                    </CardActions>
                </Card>
                :
                false ? <p>ちょまちや！！！！</p>
                    :
                    <p>データ取得失敗</p>
            }

        </>
    )
};

export default PokeCard;