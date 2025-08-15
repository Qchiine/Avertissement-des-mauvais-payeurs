interface SendWarningProps {
  clientsCount: number;
  onConfirm: () => void;
  onCancel: () => void;
  isSending: boolean;
  sendMode: 'SMS' | 'WhatsApp' | 'PDF';
}

export default function SendWarning({ clientsCount, onConfirm, onCancel, isSending, sendMode }: SendWarningProps) {
  return (
    <div className="modal-overlay">
      <div className="modal-content send-warning-content">
        <h3>Confirmation d'envoi</h3>
        <p>
          Vous êtes sur le point d'envoyer un message via <strong>{sendMode}</strong> à <strong>{clientsCount}</strong> client(s).
        </p>
        <p>Cette action est irréversible. Voulez-vous continuer ?</p>
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onCancel} disabled={isSending}>
            Annuler
          </button>
          <button className="btn-confirm" onClick={onConfirm} disabled={isSending}>
            {isSending ? 'Envoi en cours...' : "Confirmer l'envoi"}
          </button>
        </div>
      </div>
    </div>
  );
}
