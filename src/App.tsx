import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import ClientsTablePage from "./pages/ClientsTablePage";
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ClientsTablePage />} />
        <Route path="/clients" element={<ClientsTablePage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
