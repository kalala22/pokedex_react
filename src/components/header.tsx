import { useAuth0 } from "@auth0/auth0-react";

export default function Header() {
  // Récupération des infos Auth0
  const { loginWithRedirect, logout, user, isAuthenticated, isLoading } =
    useAuth0();

  return (
    <header className="mt-10 mb-8 font-montserrat flex justify-between items-center px-4 md:px-12 lg:px-24">
      {/* Partie Gauche : Titres */}
      <div className="flex flex-col">
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
          Pokédex
        </h1>
        <p className="text-sm md:text-lg mt-1 text-gray-500 font-medium">
          Search for your favorite Pokémon.
        </p>
      </div>

      {/* Partie Droite : Avatar / Login */}
      <div className="flex items-center gap-4">
        {/* État de chargement (optionnel mais propre) */}
        {isLoading && (
          <div className="w-10 h-10 bg-gray-200 rounded-full animate-pulse"></div>
        )}

        {/* Si connecté : Afficher l'avatar et le bouton logout */}
        {!isLoading && isAuthenticated && user ? (
          <div className="flex items-center gap-4">
            {/* Infos texte (caché sur mobile pour gagner de la place) */}
            <div className="hidden md:block text-right">
              <p className="text-sm font-bold text-gray-700">{user.name}</p>
              <button
                onClick={() =>
                  logout({ logoutParams: { returnTo: window.location.origin } })
                }
                className="text-xs text-red-500 hover:underline font-semibold"
              >
                Se déconnecter
              </button>
            </div>

            {/* Image de profil */}
            <img
              src={user.picture}
              alt={user.name}
              className="w-12 h-12 rounded-full border-2 border-red-500 shadow-sm object-cover"
              title="Cliquez pour voir les options"
            />
          </div>
        ) : (
          /* Si PAS connecté : Afficher le bouton de connexion */
          !isLoading && (
            <button
              onClick={() => loginWithRedirect()}
              className="bg-red-600 text-white px-5 py-2 rounded-full font-bold shadow-md hover:bg-red-700 transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              Connexion
            </button>
          )
        )}
      </div>
    </header>
  );
}
