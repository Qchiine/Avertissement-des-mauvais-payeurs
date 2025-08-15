interface NotificationProps {
  type: "success" | "error";
  message: string;
  onClose: () => void;
}

export default function Notification({ type, message, onClose }: NotificationProps) {
  return (
    <div className={`notif ${type}`} style={{
      padding: '16px',
      borderRadius: '8px',
      margin: '16px 0',
      color: type === 'success' ? '#155724' : '#721c24',
      background: type === 'success' ? '#d4edda' : '#f8d7da',
      border: `1px solid ${type === 'success' ? '#c3e6cb' : '#f5c6cb'}`
    }}>
      <span>{message}</span>
      <button onClick={onClose} className="notification-close-btn">
        &times;
      </button>
    </div>
  );
}