import "./App.css";
import Header from "./components/header";
import InputSearch from "./components/inputSeach";
import ContainerPokemon from "./components/containerPokemon/containerPokemon";
import { useState } from "react";
import DetailPokemon from "./components/containerPokemon/detailPokemons";
import { Routes, Route } from "react-router-dom";
import Login from "./components/login";
import { useAuth0 } from "@auth0/auth0-react";

function Home() {
  const { isAuthenticated, isLoading } = useAuth0();
  const [search, setSearch] = useState<string>("");

  if (isLoading) return <div>Chargement...</div>;

  // Si pas connecté, on affiche la page de Login au lieu de la liste
  if (!isAuthenticated) {
    return <Login />;
  }
  return (
    <div className="m-5">
      <Header />
      <InputSearch search={search} setSearch={setSearch} />
      <ContainerPokemon search={search} />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      {/* Si l'URL est "/", on affiche Home */}
      <Route path="/" element={<Home />} />

      {/* Si l'URL est "/pokemon/quelquechose", on affiche DetailPokemon */}
      <Route path="/pokemon/:id" element={<DetailPokemon />} />
    </Routes>
  );
}

export default App;
