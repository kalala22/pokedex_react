import { useEffect, useState } from "react";
import CardPokemon from "./cardPokemon";
import type { Pokemon } from "../../types";
export default function ContainerPokemon({ search }: { search: string }) {
  //   const API_POKEMON = "https://pokeapi.co/api/v2/pokemon?limit=151";
  const [listPokemon, setListPokemon] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const fetchAllPokemon = async () => {
      try {
        // 1. On récupère la liste des 151 premiers
        const response = await fetch(
          "https://pokeapi.co/api/v2/pokemon?limit=500"
        );
        const data = await response.json();

        // 2. On prépare un tableau de promesses pour aller chercher les détails de CHAQUE pokemon
        const promises = data.results.map(
          async (pokemonBasic: { name: string; url: string }) => {
            const res = await fetch(pokemonBasic.url); // On fetch l'URL spécifique du pokemon
            const details = await res.json(); // On récupère "tout ce qui vient avec"
            console.log("Détails du Pokémon:", details);
            // 3. On formate proprement l'objet
            return details;
          }
        );

        // 4. On attend que les 151 requêtes soient finies
        const results = await Promise.all(promises);

        setListPokemon(results);
        setLoading(false);
      } catch (error) {
        console.error("Erreur lors du chargement:", error);
        setLoading(false);
      }
    };

    fetchAllPokemon();
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center">
        <div className="loading loading-bars loading-xl"></div>
      </div>
    );
  }

  return (
    <div className="max-w-full flex flex-wrap  p-2">
      {listPokemon
        .filter((pokemon) =>
          pokemon.name.toLowerCase() === ""
            ? pokemon
            : pokemon.name.includes(search.toLowerCase())
        )
        .map((pokemon) => (
          <CardPokemon key={pokemon.id} pokemon={pokemon} />
        ))}
    </div>
  );
}
