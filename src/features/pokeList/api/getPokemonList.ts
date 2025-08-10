import { POKEAREAS } from "../../../constants/constants";
import pokeApi from "../../../lib/pokeApi";
import { AreaNo, Pokemon } from "../../../types/types";

export const getPokemonLists = async (targetArea: AreaNo) => {
    const pokePromiseRes = [];

    for (let i = POKEAREAS[targetArea].firstNo; i <= POKEAREAS[targetArea].lastNO; i++) {
        pokePromiseRes.push(pokeApi.get<Pokemon>("/" + i));
    }

    const pokeResponse = await Promise.all(pokePromiseRes);

    return pokeResponse.map((res) => res.data);
};

export const getPokemon = async (id: number) => {
    const res = await pokeApi.get<Pokemon>(`/${id}`);

    return res.data;
};
