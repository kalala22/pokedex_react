import "./App.css";
import Header from "./components/header";
import InputSearch from "./components/inputSeach";
import ContainerPokemon from "./components/containerPokemon/containerPokemon";
import { useState } from "react";
import DetailPokemon from "./components/containerPokemon/detailPokemons";
import { Routes, Route } from "react-router-dom";

function Home() {
  const [search, setSearch] = useState<string>("");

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
      {/* Si l'URL est "/", on affiche Home */}
      <Route path="/" element={<Home />} />

      {/* Si l'URL est "/pokemon/quelquechose", on affiche DetailPokemon */}
      <Route path="/pokemon/:id" element={<DetailPokemon />} />
    </Routes>
  );
}

export default App;
