import { JP, JP_HRKT } from "../../../constants/constants";
import { speciesType } from "../../../types/types"

export const extractionJpSpecies = (specie?: speciesType) => {
    const jpSpecie = specie?.flavor_text_entries.find(entry => entry.language.name === JP)?.flavor_text;
    return jpSpecie;
}

export const extractionJpPokemonInfo = (targetPokemonName?: speciesType) => {
    const jpPokemonNames = targetPokemonName?.names.find(name => name.language.name === JP_HRKT)?.name;
    return jpPokemonNames;
}
