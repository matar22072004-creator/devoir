import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import filmsDepart from "./data/films";
import Navbar from "./components/Navbar";
import Accueil from "./pages/Accueil";
import Films from "./pages/Films";
import AjouterFilm from "./pages/AjouterFilm";
import Favoris from "./pages/Favoris";

function App() {
  const [films, setFilms] = useState(filmsDepart);

  function ajouterFilm(film) {
    setFilms([...films, film]);
  }

  return (
    <>
      <Navbar nombreFavoris={0} />
      <div className="container py-4">
        <Routes>
          <Route path="/" element={<Accueil nombreFilms={films.length} />} />
          <Route path="/films" element={<Films films={films} />} />
          <Route path="/ajouter" element={<AjouterFilm onAjouter={ajouterFilm} />} />
          <Route path="/favoris" element={<Favoris />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
