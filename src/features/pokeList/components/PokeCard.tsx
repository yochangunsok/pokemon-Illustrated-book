import { Button, Card, CardActions, CardContent, Typography } from "@mui/material";
import pokemon from "../../../types/pokeDetail";
import { useState } from "react";


type Props = {
    pokemon: pokemon,
    species: string
}


const PokeCard = (props: Props) => {
    const { pokemon, species } = props;
    const [isDisplay, setisDisplay] = useState<boolean>(false);

    const changeisDisplay = () => {
        setisDisplay(!isDisplay);
    }

    type StatName = keyof typeof statName;

    const statName = {
        "hp": "hp",
        "attack": "こうげき",
        "defense": "ぼうぎょ",
        "special-attack": "とくこう",
        "special-defense": "とくぼう",
        "speed": "すばやさ",
    } as const;

    return (
        <>
            <Card sx={{ maxWidth: 350 }} style={{ margin: "auto", marginBottom: 50, marginTop: 50 }}>
                <CardContent>
                    <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
                        No.{pokemon.id}
                    </Typography>
                    <Typography variant="h5" component="div">
                        {pokemon.name}
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>
                        type: {pokemon.types[0].type.name},{pokemon.types[1]?.type.name}
                    </Typography>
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
                                        return <li>{statName[ele.stat.name as StatName]} : {ele.base_stat}</li>
                                    }
                                    )}
                                </ul>
                            </div>
                            <div>{species}</div>
                            <Button size="large" variant="text" onClick={changeisDisplay}>閉じる</Button>
                        </Typography>
                    )}
                </CardActions>
            </Card>
        </>
    )
};

export default PokeCard;