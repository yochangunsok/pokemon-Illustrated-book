import { Card, CardContent, Typography } from "@mui/material";
import { Pokemon, speciesType } from "../../../types/types";
import { useQuery } from "@tanstack/react-query";
import { getPokemonSpecie } from "../api/getPokemonSpecies";
import { extractionJpPokemonInfo } from "../utils/extractionJpSpecies";

type Props = {
    pokemon: Pokemon;
};

const PokeAbstractCard = ({ pokemon }: Props) => {
    //ポケモンの説明取得
    const {
        data: pokemonSpecie,
        isLoading,
        error: pokemonSpecieError,
    } = useQuery<speciesType>({
        queryKey: ["getPokemonSpecies", pokemon.id],
        queryFn: () => getPokemonSpecie(pokemon),
        enabled: !!pokemon,
    });
    if (pokemonSpecieError) throw new Error("species was not found");

    const jpPokemonName = extractionJpPokemonInfo(pokemonSpecie);

    return (
        <>
            <Card sx={{ maxWidth: 200 }}>
                <CardContent>
                    <Typography variant="h5">No.{pokemon.id}</Typography>
                    <div>
                        <img src={pokemon.sprites.front_default}></img>
                    </div>
                    <Typography sx={{ color: "text.secondary", mb: 1.5 }}>
                        {jpPokemonName}
                    </Typography>
                </CardContent>
            </Card>
        </>
    );
};

export default PokeAbstractCard;
