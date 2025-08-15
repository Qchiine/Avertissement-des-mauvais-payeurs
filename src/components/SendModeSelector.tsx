interface SendModeSelectorProps {
  onSelectMode: (mode: 'SMS' | 'WhatsApp' | 'PDF') => void;
  onClose: () => void;
  isSending: boolean;
}

export default function SendModeSelector({ onSelectMode, onClose, isSending }: SendModeSelectorProps) {
  const sendModes = [
    { id: 'SMS', label: 'SMS' },
    { id: 'WhatsApp', label: 'WhatsApp' },
    { id: 'PDF', label: 'PDF' }
  ];

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>Choisir le mode d'envoi</h3>
        <div className="send-mode-selector-container">
          {sendModes.map((mode) => (
            <button
              key={mode.id}
              className="send-mode-btn"
              onClick={() => onSelectMode(mode.id as 'SMS' | 'WhatsApp' | 'PDF')}
              disabled={isSending}
            >
              {mode.label}
            </button>
          ))}
        </div>
        <div className="modal-actions">
          <button className="btn-cancel" onClick={onClose} disabled={isSending}>
            Annuler
          </button>
        </div>
      </div>
    </div>
  );
}
