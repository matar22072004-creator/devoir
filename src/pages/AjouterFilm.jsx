import { useState } from "react";
import { useNavigate } from "react-router-dom";

const formulaireVide = {
  titre: "",
  realisateur: "",
  annee: "",
  note: "",
  genre: "",
  image: ""
};

function AjouterFilm({ onAjouter }) {
  const [formulaire, setFormulaire] = useState(formulaireVide);
  const navigate = useNavigate();

  function modifierChamp(e) {
    setFormulaire({ ...formulaire, [e.target.name]: e.target.value });
  }

  function reinitialiser() {
    setFormulaire(formulaireVide);
  }

  function enregistrer(e) {
    e.preventDefault();
    onAjouter({
      ...formulaire,
      id: Date.now(),
      annee: Number(formulaire.annee),
      note: Number(formulaire.note)
    });
    reinitialiser();
    navigate("/films");
  }

  return (
    <div className="row justify-content-center">
      <div className="col-lg-8">
        <h2 className="mb-4">Ajouter un film</h2>
        <form className="card card-body shadow-sm" onSubmit={enregistrer}>
          <div className="mb-3">
            <label className="form-label">Titre *</label>
            <input className="form-control" name="titre" value={formulaire.titre} onChange={modifierChamp} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Réalisateur *</label>
            <input className="form-control" name="realisateur" value={formulaire.realisateur} onChange={modifierChamp} required />
          </div>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Année *</label>
              <input type="number" min="1888" max="2100" className="form-control" name="annee" value={formulaire.annee} onChange={modifierChamp} required />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Note sur 10 *</label>
              <input type="number" min="0" max="10" className="form-control" name="note" value={formulaire.note} onChange={modifierChamp} required />
            </div>
          </div>
          <div className="mb-3">
            <label className="form-label">Genre *</label>
            <select className="form-select" name="genre" value={formulaire.genre} onChange={modifierChamp} required>
              <option value="">Choisir un genre</option>
              <option>Action</option>
              <option>Comédie</option>
              <option>Drame</option>
              <option>Romance</option>
              <option>Science-fiction</option>
              <option>Thriller</option>
              <option>Animation</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="form-label">URL de l'affiche *</label>
            <input type="url" className="form-control" name="image" placeholder="https://..." value={formulaire.image} onChange={modifierChamp} required />
          </div>
          <div className="d-flex gap-2">
            <button className="btn btn-primary" type="submit">Enregistrer</button>
            <button className="btn btn-secondary" type="button" onClick={reinitialiser}>Réinitialiser</button>
          </div>
        </form>
      </div>
    </div>
  );
}
export default AjouterFilm;
