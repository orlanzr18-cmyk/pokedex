const getPokemonApi = async (nameOrId) => {
    const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${nameOrId}`);
    if (!response.ok) {
        throw new Error(`No se encontró "${nameOrId}" (${response.status})`);
    }
    return response.json();
};

const getPokemonSprites = (data) => {
    const s = data.sprites;
    const claves = [
        "front_default", "back_default",
        "front_female", "back_female",
        "front_shiny", "back_shiny",
    ];
    return claves.filter((k) => s[k]).map((k) => s[k]);
};

const form = document.getElementById("form");
const input = document.getElementById("busqueda");
const mensaje = document.getElementById("mensaje");
const resultado = document.getElementById("resultado");
const nombre = document.getElementById("nombre");
const tipos = document.getElementById("tipos");
const contenedor = document.getElementById("sprites");

const buscar = async (valor) => {
    mensaje.textContent = "Buscando...";
    mensaje.className = "";
    mensaje.hidden = false;
    resultado.hidden = true;

    try {
        const data = await getPokemonApi(valor.trim().toLowerCase());

        nombre.textContent = `#${data.id} ${data.name}`;
        tipos.textContent = "Tipo: " + data.types.map((t) => t.type.name).join(" / ");

        contenedor.replaceChildren();
        getPokemonSprites(data).forEach((url) => {
            const img = document.createElement("img");
            img.src = url;
            img.alt = `Sprite de ${data.name}`;
            contenedor.appendChild(img);
        });

        mensaje.hidden = true;
        resultado.hidden = false;
    } catch (err) {
        mensaje.textContent = err.message;
        mensaje.className = "error";
    }
};

form.addEventListener("submit", (e) => {
    e.preventDefault();
    buscar(input.value);
});

buscar("pikachu");