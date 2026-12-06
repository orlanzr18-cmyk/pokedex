import { useState } from "react";

export default function Buscador({ onBuscar }) {
    const [valor, setValor] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (valor.trim()) onBuscar(valor.trim().toLowerCase());
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={valor}
                onChange={(e) => setValor(e.target.value)}
                placeholder="Nombre o número (ej. pikachu, 25)"
                required
            />
            <button type="submit">Buscar</button>
        </form>
    );
}