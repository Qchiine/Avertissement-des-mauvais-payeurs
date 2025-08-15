interface Props {
  prixFiltre: string;
  setPrixFiltre: (value: string) => void;
  facturesFiltre: string;
  setFacturesFiltre: (value: string) => void;
}

export default function ClientsFilters({ prixFiltre, setPrixFiltre, facturesFiltre, setFacturesFiltre }: Props) {
  return (
    <div className="clients-filters">
      <div className="filter-group">
        <label>Prix:</label>
        <div className="filter-input-wrapper">
          <input
            type="text"
            placeholder="Tapez le prix souhaité"
            value={prixFiltre}
            onChange={(e) => setPrixFiltre(e.target.value)}
          />
          <button className="search-btn">Q</button>
        </div>
      </div>
      <div className="filter-group">
        <label>Nombre de factures:</label>
        <div className="filter-input-wrapper">
          <input
            type="text"
            placeholder="Tapez le nombre souhaité"
            value={facturesFiltre}
            onChange={(e) => setFacturesFiltre(e.target.value)}
          />
          <button className="search-btn">Q</button>
        </div>
      </div>
    </div>
  );
}