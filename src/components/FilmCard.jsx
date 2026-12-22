function FilmCard({ film }) {
  return (
    <div className="card h-100 shadow-sm">
      <img src={film.image} className="card-img-top" alt={film.titre} />
      <div className="card-body">
        <h5 className="card-title">{film.titre}</h5>
        <p className="text-secondary mb-1">{film.realisateur}</p>
        <p className="mb-1">{film.annee} · {film.genre}</p>
        <p className="mb-0">
          <i className="bi bi-star-fill text-warning"></i> {film.note}/10
        </p>
      </div>
    </div>
  );
}

export default FilmCard;