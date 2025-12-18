import type { Pokemon } from "../../types";
import { useNavigate } from "react-router-dom";
const typeColors: Record<string, string> = {
  grass: "bg-green-100 border-green-500",
  fire: "bg-orange-100 border-orange-500",
  water: "bg-blue-100 border-blue-500",
  bug: "bg-lime-100 border-lime-500",
  normal: "bg-gray-100 border-gray-400",
  poison: "bg-purple-100 border-purple-500",
  electric: "bg-yellow-100 border-yellow-500",
  ground: "bg-yellow-200 border-yellow-600",
  fairy: "bg-pink-100 border-pink-400",
  fighting: "bg-red-100 border-red-700",
  psychic: "bg-pink-200 border-pink-600",
  rock: "bg-stone-200 border-stone-600",
  ghost: "bg-indigo-100 border-indigo-700",
  ice: "bg-cyan-100 border-cyan-400",
  dragon: "bg-violet-100 border-violet-600",
  // Fallback
  default: "bg-white border-gray-200",
};

export default function CardPokemon({ pokemon }: { pokemon: Pokemon }) {
  const navigate = useNavigate();

  const mainType = pokemon.types[0].type.name;
  const colorClass = typeColors[mainType] || typeColors.default;

  const imageSrc =
    pokemon.sprites.other?.["official-artwork"].front_default ||
    pokemon.sprites.front_default;

  const handleClick = () => {
    navigate(`/pokemon/${pokemon.id}`);
  };
  return (
    <div className="w-1/2 p-2 font-montserrat">
      <div
        onClick={handleClick}
        className={`flex flex-col justify-between items-center border h-72 rounded-2xl shadow-md transition-transform hover:scale-105 cursor-pointer p-4 ${colorClass}`}
      >
        <span className="self-end text-xs font-bold opacity-60">
          #{String(pokemon.id).padStart(3, "0")}
        </span>

        <img
          src={imageSrc || "/placeholder.png"}
          alt={pokemon.name}
          className="w-32 h-32 object-contain drop-shadow-lg"
        />

        <div className="text-center mt-2">
          <h2 className="text-xl font-bold capitalize text-gray-800">
            {pokemon.name}
          </h2>

          {/* Affichage des types (badges) */}
          <div className="flex gap-1 justify-center mt-2  rounded-full px-3 py-1 bg-white/70">
            {pokemon.types.map((slot) => (
              <span key={slot.type.name} className="...">
                {slot.type.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
