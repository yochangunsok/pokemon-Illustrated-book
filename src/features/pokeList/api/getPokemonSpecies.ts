import axios from "axios";
import { Pokemon, speciesType } from "../../../types/types";

export const getPokemonSpecies = async (pokeomonLsits: Pokemon[]) => {
    const responseSpecies = [];

    for (const poke of pokeomonLsits) {
        responseSpecies.push(await axios.get<speciesType>(poke.species.url));
    }

    return responseSpecies.map(res => res.data);
}

export const getPokemonSpecie = async (targetPokemon: Pokemon) => {
    const res = await axios.get<speciesType>(targetPokemon.species.url);

    return res.data;
}
