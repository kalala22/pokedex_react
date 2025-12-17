import "./App.css";
import Header from "./components/header";
import InputSearch from "./components/inputSeach";
import ContainerPokemon from "./components/containerPokemon/containerPokemon";
import { useState } from "react";
function App() {
  const [search, setSearch] = useState<string>("");
  console.log("Search in App.tsx:", search);
  return (
    <>
      <div className="m-5">
        <Header />
        <InputSearch search={search} setSearch={setSearch} />
        <ContainerPokemon search={search} />
      </div>
    </>
  );
}

export default App;
