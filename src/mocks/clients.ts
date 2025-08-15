// import { Client } from '../pages/ClientsTablePage';

// export async function getClients(
//   prixMin: number | null,
//   facturesMin: number | null,
//   page: number,
//   pageSize: number
// ) {
//   const response = await fetch(`${API_URL}/clients`, {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify({
//       prixMin,
//       facturesMin,
//       page,
//       pageSize
//     })
//   });
  
//   return response.json();
// }


interface Client {
  nom: string;
  prenom: string;
  compteur: string;
  contrat: string;
  prix: number;
  factures: number;
}

// Données de clients mockées
const mockClients: Client[] = [
  {
    nom: "alia",
    prenom: "bennani",
    compteur: "123456",
    contrat: "001",
    prix: 950,
    factures: 3
  },
  {
    nom: "Mohammed",
    prenom: "ettounsi",
    compteur: "789012",
    contrat: "002",
    prix: 200,
    factures: 5
  },
  {
    nom: "yassmine",
    prenom: "ait halibi",
    compteur: "345678",
    contrat: "003",
    prix: 500,
    factures: 4
  },
  {
    nom: "jalal",
    prenom: "mensour",
    compteur: "901234",
    contrat: "004",
    prix: 300,
    factures: 2
  },
  {
    nom: "naima ",
    prenom: "tahiri",
    compteur: "567890",
    contrat: "005",
    prix: 250,
    factures: 6
  },
  {
    nom: "sara",
    prenom: "hmimsa",
    compteur: "123456",
    contrat: "006",
    prix: 200,
    factures: 4
  },
  {
    nom: "rim",
    prenom: "fenan",
    compteur: "789012",
    contrat: "007",
    prix: 1000,
    factures: 5
  },
  {
    nom: "bahija",
    prenom: "hafid",
    compteur: "345678",
    contrat: "008",
    prix: 860,
    factures: 3
  },
  {
    nom: "reda",
    prenom: "mansour",
    compteur: "901234",
    contrat: "009",
    prix: 450,
    factures: 4
  }
];

// Fonction pour filtrer les clients selon les critères
export function filterClients(
  clients: Client[],
  prixMin: number | null,
  facturesMin: number | null
): Client[] {
  return clients.filter(client => {
    const prixOk = prixMin === null || client.prix >= prixMin;
    const facturesOk = facturesMin === null || client.factures >= facturesMin;
    return prixOk && facturesOk;
  });
}

// Fonction pour simuler l'API
export async function getClients(
  prixMin: number | null,
  facturesMin: number | null,
  page: number = 1,
  pageSize: number = 8
) {
  // Simuler un délai pour l'API
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Filtrer les clients
  const filteredClients = filterClients(mockClients, prixMin, facturesMin);

  // Calculer la pagination
  const totalEntries = filteredClients.length;
  const totalPages = Math.ceil(totalEntries / pageSize);
  const startIndex = (page - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedClients = filteredClients.slice(startIndex, endIndex);

  return {
    clients: paginatedClients,
    currentPage: page,
    totalPages,
    totalEntries
  };
}
