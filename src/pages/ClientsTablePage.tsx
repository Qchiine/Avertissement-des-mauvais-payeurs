import { useState, useEffect } from "react";
import ClientsFilters from "../components/ClientsFilters";
import ClientsTable from "../components/ClientsTable";
import MessageEditor from "../components/MessageEditor";
import Notification from "../components/Notification";
import SendModeSelector from "../components/SendModeSelector";
import SendWarning from "../components/SendWarning";
import { getClients } from "../mocks/clients";
import "../components/modals.css";
import "./ClientsPage.css";

interface Client {
  nom: string;
  prenom: string;
  compteur: string;
  contrat: string;
  prix: number;
  factures: number;
}

interface NotificationType {
  type: "success" | "error";
  message: string;
}

const PAGE_SIZE = 8;

export default function ClientsTablePage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalEntries, setTotalEntries] = useState(0);
  const [prixFiltre, setPrixFiltre] = useState("");
  const [facturesFiltre, setFacturesFiltre] = useState("");
  const [notification, setNotification] = useState<NotificationType | null>(null);
  const [message, setMessage] = useState<string>("");
  const [showMessageEditor, setShowMessageEditor] = useState(false);
  const [showSendWarning, setShowSendWarning] = useState(false);
  const [showModeSelector, setShowModeSelector] = useState(false);
  const [selectedMode, setSelectedMode] = useState<'SMS' | 'WhatsApp' | 'PDF' | null>(null);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    fetchClients(1);
  }, [prixFiltre, facturesFiltre]);

  const fetchClients = async (currentPage: number) => {
    setLoading(true);
    try {
      const prix = prixFiltre ? Number(prixFiltre) : null;
      const factures = facturesFiltre ? Number(facturesFiltre) : null;
      const data = await getClients(prix, factures, currentPage, PAGE_SIZE);
      setClients(data.clients);
      setTotalPages(data.totalPages);
      setTotalEntries(data.totalEntries);
      setPage(data.currentPage);
    } catch (error) {
      setNotification({
        type: "error",
        message: "Erreur lors de la récupération des clients.",
      });
    } finally {
      setLoading(false);
    }
  };

  const handleSendMessage = () => {
    setShowMessageEditor(true);
  };

  const handleSaveMessage = (message: string) => {
    setMessage(message);
    setShowMessageEditor(false);
    setShowModeSelector(true);
  };

  const handleSelectMode = (mode: 'SMS' | 'WhatsApp' | 'PDF') => {
    setSelectedMode(mode);
    setShowModeSelector(false);
    setShowSendWarning(true);
  };

  const handleSend = async () => {
    if (!selectedMode) return;

    setSending(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      setNotification({
        type: "success",
        message: `Messages envoyés avec succès à ${totalEntries} client(s)`,
      });
      setShowSendWarning(false);
      setSelectedMode(null);
    } catch (error) {
      setNotification({
        type: "error",
        message: "Erreur lors de l'envoi des messages. Veuillez réessayer.",
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="clients-page-wrapper">
      <div className="clients-table-container"> 
      {notification && (
        <Notification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification(null)}
        />
      )}

      <div className="send-messages-container">
        <button
          className="send-messages-btn"
          onClick={handleSendMessage}
          disabled={loading || clients.length === 0}
        >
          Envoyer des messages
        </button>
      </div>

      <ClientsFilters
        prixFiltre={prixFiltre}
        setPrixFiltre={setPrixFiltre}
        facturesFiltre={facturesFiltre}
        setFacturesFiltre={setFacturesFiltre}
      />

      <ClientsTable
        clients={clients}
        loading={loading}
        page={page}
        setPage={fetchClients} 
        totalPages={totalPages}
        totalEntries={totalEntries}
        pageSize={PAGE_SIZE}
      />

      {showMessageEditor && (
        <MessageEditor
          initialMessage={message}
          onSave={handleSaveMessage}
          onClose={() => setShowMessageEditor(false)}
          clients={clients}
        />
      )}

      {showModeSelector && (
        <SendModeSelector 
          onSelectMode={handleSelectMode} 
          onClose={() => setShowModeSelector(false)} 
          isSending={sending} 
        />
      )}

      {showSendWarning && selectedMode && (
        <SendWarning
          clientsCount={totalEntries}
          onConfirm={handleSend}
          onCancel={() => {
            setShowSendWarning(false);
            setSelectedMode(null);
          }}
          isSending={sending}
          sendMode={selectedMode}
        />
      )}
    </div>
  </div>
  );
}