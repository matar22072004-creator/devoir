import { Link, useLocation } from "react-router-dom";

function Navbar({ nombreFavoris }) {
  const { pathname } = useLocation();

  function styleLien(chemin) {
    if (pathname === chemin) {
      return "nav-link text-warning fw-bold";
    }
    return "nav-link text-white-50";
  }

  return (
    <nav className="navbar navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/">
          <span className="text-warning">C</span>INÉ+
        </Link>
        <div className="d-flex gap-3">
          <Link className={styleLien("/")} to="/">Accueil</Link>
          <Link className={styleLien("/films")} to="/films">Films</Link>
          <Link className={styleLien("/ajouter")} to="/ajouter">Ajouter</Link>
          <Link className={styleLien("/favoris")} to="/favoris">
            Favoris{" "}
            <span className="badge bg-warning text-dark">{nombreFavoris}</span>
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;