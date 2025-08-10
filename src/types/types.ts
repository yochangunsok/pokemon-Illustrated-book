import { POKEAREAS, STATNAME } from "../constants/constants"

export type Pokemon = {
    id: number,
    name: string,
    types: {
        type: {
            name: string,
            url: string
        }
    }[],
    sprites: {
        front_default: string,
        back_default: string
    },
    stats: {
        base_stat: number,
        stat: { name: StatName }
    }[],
    species: { url: string }
}

export type speciesType = {
    flavor_text_entries: {
        flavor_text: string,
        language: { name: string }
    }[],
    names: {
        language: {
            name: string
        },
        name: string
    }[]
}

export type PokemonDetailInfo = Omit<speciesType, "flavor_text_entries">

export type AreaNo = keyof typeof POKEAREAS;

export type StatName = keyof typeof STATNAME;
