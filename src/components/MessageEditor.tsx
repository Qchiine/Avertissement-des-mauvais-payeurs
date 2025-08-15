import  { useState } from 'react';
import MessagePreview from './MessagePreview';

interface MessageEditorProps {
  onSave: (message: string) => void;
  initialMessage?: string;
  onClose: () => void;
  clients: {
    nom: string;
    prenom: string;
    compteur: string;
    prix: number;
    factures: number;
  }[];
}

export default function MessageEditor({ onSave, initialMessage = '', onClose, clients }: MessageEditorProps) {
  const defaultMessage = `Bonjour {prenom} {nom},

Nous vous rappelons que vous avez {factures} facture(s) impayée(s) pour votre compte {compteur}.
Le montant total à payer est de {prix} DHS.

Pour éviter tout dérangement, nous vous invitons à régler votre facture au plus vite.

Cordialement,
L'équipe de gestion des comptes`;

  const [message, setMessage] = useState(initialMessage || defaultMessage);

  const [previewClientIndex, setPreviewClientIndex] = useState(0);



  const handleSave = () => {
    onSave(message);
    onClose();
  };

  const handleClose = () => {
    onClose();
  };

  const handlePreviewClient = (index: number) => {
    setPreviewClientIndex(index);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="message-editor">
          <h3>Éditeur de message</h3>
          <div className="message-editor-container">

            <div className="message-editor-header">
              <h4>Message d'avertissement</h4>
            </div>
            <textarea
              className="message-editor-textarea"
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
              }}
              placeholder="Écrivez votre message ici... Utilisez les variables pour personnaliser le message."
              rows={8}
            />
            
            {/* Sélection du client pour la prévisualisation */}
            <div className="message-editor-preview-selector">
              <label>Prévisualiser pour le client :</label>
              <select
                value={previewClientIndex}
                onChange={(e) => handlePreviewClient(Number(e.target.value))}
              >
                {clients.map((client, index) => (
                  <option key={index} value={index}>
                    {client.nom} {client.prenom}
                  </option>
                ))}
              </select>
            </div>

            {/* Prévisualisation du message */}
            {clients.length > 0 && (
              <MessagePreview
                message={message}
                client={clients[previewClientIndex]}
              />
            )}

            <div className="message-editor-actions">
              <button className="message-editor-save-btn" onClick={handleSave}>
                Sauvegarder
              </button>
              <button className="message-editor-save-btn" onClick={handleClose}>
                Annuler
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
