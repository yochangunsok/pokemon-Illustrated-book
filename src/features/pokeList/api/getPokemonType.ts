import axios from "axios";
import { Pokemon } from "../../../types/types";

export const getPokemonTypes = async (targetPokemon: Pokemon) => {
    const res = [];

    for (const type of targetPokemon.types)
        res.push(await axios.get(type.type.url));

    return res.map(type => type.data);
}