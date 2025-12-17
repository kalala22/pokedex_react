// 1. Ressource générique (Nom + URL)
export interface NamedAPIResource {
  name: string;
  url: string;
}

// 2. Les Capacités (Abilities)
export interface PokemonAbility {
  is_hidden: boolean;
  slot: number;
  ability: NamedAPIResource;
}

// 3. Les Types (Grass, Poison, etc.)
export interface PokemonType {
  slot: number;
  type: NamedAPIResource;
}

// 4. Les Statistiques (HP, Attack, etc.)
export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: NamedAPIResource;
}

// 5. Les Sprites (Images)
export interface PokemonSprites {
  back_default: string | null;
  back_female: string | null;
  back_shiny: string | null;
  back_shiny_female: string | null;
  front_default: string | null;
  front_female: string | null;
  front_shiny: string | null;
  front_shiny_female: string | null;
  other?: {
    dream_world: {
      front_default: string | null;
      front_female: string | null;
    };
    home: {
      front_default: string | null;
      front_female: string | null;
      front_shiny: string | null;
      front_shiny_female: string | null;
    };
    "official-artwork": {
      front_default: string | null;
      front_shiny: string | null;
    };
    showdown?: unknown;
  };
  versions?: unknown; // On laisse "any" ici car la structure est immense, mais on peut la typer si besoin
}

// 6. Les Mouvements (Moves)
export interface PokemonMoveVersion {
  move_learn_method: NamedAPIResource;
  version_group: NamedAPIResource;
  level_learned_at: number;
}

export interface PokemonMove {
  move: NamedAPIResource;
  version_group_details: PokemonMoveVersion[];
}

// 7. INTERFACE PRINCIPALE
export interface Pokemon {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  is_default: boolean;
  order: number;
  weight: number;
  abilities: PokemonAbility[];
  forms: NamedAPIResource[];
  game_indices: unknown[];
  held_items: unknown[];
  location_area_encounters: string;
  moves: PokemonMove[];
  past_types: unknown[];
  sprites: PokemonSprites;
  species: NamedAPIResource;
  stats: PokemonStat[];
  types: PokemonType[];
  cries: {
    latest: string;
    legacy: string;
  };
}