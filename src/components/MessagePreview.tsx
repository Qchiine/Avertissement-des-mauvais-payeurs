interface MessagePreviewProps {
  message: string;
  client: {
    nom: string;
    prenom: string;
    compteur: string;
    prix: number;
    factures: number;
  };
}

export default function MessagePreview({ message, client }: MessagePreviewProps) {
  // Remplace les variables par les valeurs du client
  const previewMessage = message
    .replace('{nom}', client.nom)
    .replace('{prenom}', client.prenom)
    .replace('{compteur}', client.compteur)
    .replace('{prix}', client.prix.toString())
    .replace('{factures}', client.factures.toString());

  return (
    <div className="message-preview">
      <h4>Prévisualisation pour {client.nom} {client.prenom}</h4>
      <div className="message-preview-content">
        {previewMessage}
      </div>
    </div>
  );
}
