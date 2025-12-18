import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import type { Pokemon } from "../../types";

// On réutilise tes couleurs pour la cohérence
const typeColors: Record<string, string> = {
  grass: "bg-green-500",
  fire: "bg-orange-500",
  water: "bg-blue-500",
  bug: "bg-lime-500",
  normal: "bg-gray-400",
  poison: "bg-purple-500",
  electric: "bg-yellow-400",
  ground: "bg-yellow-600",
  fairy: "bg-pink-400",
  fighting: "bg-red-600",
  psychic: "bg-pink-500",
  rock: "bg-stone-500",
  ghost: "bg-indigo-600",
  ice: "bg-cyan-400",
  dragon: "bg-violet-600",
  default: "bg-gray-400",
};

export default function DetailPokemon() {
  const { id } = useParams();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch unique basé sur l'ID de l'URL
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setPokemon(data);
        setLoading(false);
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (loading || !pokemon) {
    return <div className="text-center mt-20 text-xl">Chargement...</div>;
  }

  // Couleur principale
  const mainType = pokemon.types[0].type.name;
  const bgColor = typeColors[mainType] || typeColors.default;

  return (
    <div
      className={`min-h-screen text-white ${bgColor} transition-colors duration-500`}
    >
      {/* --- HEADER --- */}
      <div className="p-6 pt-10 flex justify-between font-montserrat items-center max-w-4xl mx-auto fixed-top">
        <div className="flex items-center gap-2 flex-wrap">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            className="size-6"
          >
            <path
              fillRule="evenodd"
              d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25Zm-4.28 9.22a.75.75 0 0 0 0 1.06l3 3a.75.75 0 1 0 1.06-1.06l-1.72-1.72h5.69a.75.75 0 0 0 0-1.5h-5.69l1.72-1.72a.75.75 0 0 0-1.06-1.06l-3 3Z"
              clipRule="evenodd"
            />
          </svg>
          <Link to="/" className="text-2xl font-bold hover:opacity-80">
            Retour
          </Link>
        </div>

        <span className="text-2xl font-bold">
          #{String(pokemon.id).padStart(3, "0")}
        </span>
      </div>

      {/* --- IMAGE & NOM --- */}
      <div className="flex flex-col items-center pb-10 font-montserrat">
        <h1 className="text-5xl font-extrabold capitalize mb-4 text-white drop-shadow-md">
          {pokemon.name}
        </h1>
        <div className="flex gap-2 mb-6">
          {pokemon.types.map((t) => (
            <span
              key={t.type.name}
              className="px-4 py-1 rounded-full bg-white/25 backdrop-blur-sm font-semibold capitalize"
            >
              {t.type.name}
            </span>
          ))}
        </div>
        <img
          src={pokemon.sprites.other?.["official-artwork"].front_default || ""}
          alt={pokemon.name}
          className="w-64 h-64 object-contain drop-shadow-2xl z-10"
        />
      </div>

      {/* --- DETAILS CARD (Partie Blanche) --- */}
      <div className="bg-white text-gray-800 font-montserrat rounded-t-[3rem] min-h-[50vh] p-8 -mt-12 pt-16 max-w-4xl mx-auto shadow-2xl">
        {/* Caractéristiques (Poids / Taille / Talents) */}
        <div className="flex justify-around text-center mb-10">
          <div>
            <h3 className="text-gray-500 text-sm font-bold tracking-wider">
              POIDS
            </h3>
            <p className="text-xl font-medium">{pokemon.weight / 10} kg</p>
          </div>
          <div>
            <h3 className="text-gray-500 text-sm font-bold tracking-wider">
              TAILLE
            </h3>
            <p className="text-xl font-medium">{pokemon.height / 10} m</p>
          </div>
          <div>
            <h3 className="text-gray-500 text-sm font-bold tracking-wider">
              TALENTS
            </h3>
            <div className="flex flex-col">
              {pokemon.abilities.map((a) => (
                <span
                  key={a.ability.name}
                  className="text-md capitalize font-medium"
                >
                  {a.ability.name}{" "}
                  {a.is_hidden && (
                    <span className="text-xs text-red-500">(Caché)</span>
                  )}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* --- STATS --- */}
        <h3 className={`text-xl font-bold mb-4 text-center pb-2 border-b`}>
          Statistiques de base
        </h3>
        <div className="space-y-4 max-w-2xl mx-auto">
          {pokemon.stats.map((stat) => (
            <div key={stat.stat.name} className="flex items-center">
              {/* Nom de la stat */}
              <span className="w-32 font-bold text-gray-500 uppercase text-xs tracking-wider">
                {stat.stat.name.replace("special-", "sp. ")}
              </span>

              {/* Valeur chiffrée */}
              <span className="w-10 font-bold text-right mr-4">
                {stat.base_stat}
              </span>

              {/* Barre de progression */}
              <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className={`h-full ${bgColor} opacity-80`}
                  style={{ width: `${Math.min(stat.base_stat, 150) / 1.5}%` }} // Normalisation simple
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
