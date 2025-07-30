type pokemon = {
    id: number,
    name: string,
    types: { type: { name: string } }[],
    sprites: {
        front_default: string,
        back_default: string
    },
    stats: {
        base_stat: number,
        stat: { name: string }
    }[],
    species: { url: string }
}

export default pokemon;