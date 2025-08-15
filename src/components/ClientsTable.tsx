interface Client {
  nom: string;
  prenom: string;
  compteur: string;
  contrat: string;
  prix: number;
  factures: number;
}

interface Props {
  clients: Client[];
  loading: boolean;
  page: number;
  setPage: (page: number) => void;
  totalPages: number;
  totalEntries: number;
  pageSize: number;
}

export default function ClientsTable({ clients, loading, page, setPage, totalPages, totalEntries, pageSize }: Props) {
  return (
    <>
      <table className="clients-table">
        <thead>
          <tr>
            <th>Nom et Prénom</th>
            <th>N° Compteur</th>
            <th>N° Contrat</th>
            <th>Prix</th>
            <th>Nbr Factures</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan={5} style={{ textAlign: "center" }}>Chargement...</td></tr>
          ) : clients.length === 0 ? (
            <tr><td colSpan={5} style={{ textAlign: "center" }}>Aucun client trouvé</td></tr>
          ) : (
            clients.map((client) => (
              <tr key={client.compteur + client.contrat}>
                <td>{client.nom} {client.prenom}</td>
                <td>{client.compteur}</td>
                <td>{client.contrat}</td>
                <td>{client.prix} DHS</td>
                <td>{client.factures}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      <div className="pagination">
        <span className="pagination-info">
          Affiche {Math.min((page - 1) * pageSize + 1, totalEntries)} à {Math.min(page * pageSize, totalEntries)} de {totalEntries} entrées
        </span>
        <div className="pagination-controls">
          <button onClick={() => setPage(page - 1)} disabled={page === 1}>
            Précédent
          </button>
          <span>Page {page}</span>
          <button onClick={() => setPage(page + 1)} disabled={page === totalPages}>
            Suivant
          </button>
        </div>
      </div>
    </>
  );
} 