export const getPokemon = async (nameOrId) => {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nameOrId}`);
    if (!response.ok) {
        throw new Error(`No se encontró "${nameOrId}" (${response.status})`);
    }
    return response.json();
};

export const getPokemonSprites = (data) => {
    const s = data.sprites;
    const claves = [
        "front_default",
        "back_default",
        "front_female",
        "back_female",
        "front_shiny",
        "back_shiny",
    ];
    return claves.filter((k) => s[k]).map((k) => s[k]);
};