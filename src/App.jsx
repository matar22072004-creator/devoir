import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import Films from "./pages/Films";
import AjouterFilm from "./pages/AjouterFilm";
import Favoris from "./pages/Favoris";

function App() {
  return (
    <>
      <Navbar nombreFavoris={0} />
      <div className="container py-4">
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/films" element={<Films />} />
          <Route path="/ajouter" element={<AjouterFilm />} />
          <Route path="/favoris" element={<Favoris />} />
        </Routes>
      </div>
    </>
  );
}

export default App;