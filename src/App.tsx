import { BrowserRouter, Routes, Route } from "react-router-dom";
import SellerAccessPage from "./pages/SellerAccessPage";
import SellerDashboardPage from "./pages/SellerDashboardPage";
import { SellerSessionProvider } from "./context/SellerSessionContext";

export default function App() {
  return (
    <SellerSessionProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/p/:packCode" element={<SellerAccessPage />} />
          <Route path="/dashboard" element={<SellerDashboardPage />} />
        </Routes>
      </BrowserRouter>
    </SellerSessionProvider>
  );
}
