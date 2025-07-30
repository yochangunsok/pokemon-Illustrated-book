import { Card, CardContent, Typography } from "@mui/material";
import pokemon from "../../../types/pokeDetail";


const PokeAbstractCard = (props: { pokemon: pokemon }) => {
    return (
        <>
            <Card sx={{ maxWidth: 200 }}>
                <CardContent>
                    <Typography variant="h5">
                        No.{props.pokemon.id}
                    </Typography>
                    <div>
                        <img src={props.pokemon.sprites.front_default}></img>
                    </div>
                    <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>
                        {props.pokemon.name}
                    </Typography>
                </CardContent>
            </Card>
        </>
    )
};

export default PokeAbstractCard;