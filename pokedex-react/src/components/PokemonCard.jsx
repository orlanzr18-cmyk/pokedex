import { getPokemonSprites } from "../api/pokeApi";

export default function PokemonCard({ pokemon }) {
    const sprites = getPokemonSprites(pokemon);

    return (
        <section className="tarjeta">
            <h2 id="nombre">
                #{pokemon.id} {pokemon.name}
            </h2>
            <p id="tipos">
                Tipo: {pokemon.types.map((t) => t.type.name).join(" / ")}
            </p>
            <div className="sprites">
                {sprites.map((url) => (
                    <img key={url} src={url} alt={`Sprite de ${pokemon.name}`} />
                ))}
            </div>
        </section>
    );
}