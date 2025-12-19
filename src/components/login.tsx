import { useAuth0 } from "@auth0/auth0-react";

export default function Login() {
  const { loginWithRedirect, isLoading } = useAuth0();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center">
        <div className="loading loading-bars loading-xl"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden text-center pb-10">
        {/* Header Rouge */}
        <div className="bg-red-600 p-8 relative mb-12">
          <div className="absolute top-full left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-white rounded-full border-4 border-gray-200 flex items-center justify-center">
            <div className="w-10 h-10 border-2 border-gray-400 rounded-full"></div>
          </div>
          <h2 className="text-3xl font-extrabold text-white uppercase tracking-wider">
            Bienvenue
          </h2>
        </div>

        {/* Contenu */}
        <div className="px-8">
          <h3 className="text-xl font-bold text-gray-800 mb-2">Pokédex App</h3>
          <p className="text-gray-500 mb-8">
            Connectez-vous pour accéder à la liste complète et aux détails des
            Pokémon.
          </p>

          {/* Bouton Auth0 */}
          <button
            onClick={() => loginWithRedirect()} // Redirige vers la page Auth0
            className="w-full bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 transition duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5 flex justify-center items-center gap-2"
          >
            <span>Se connecter / S'inscrire</span>
          </button>
        </div>
      </div>
    </div>
  );
}
