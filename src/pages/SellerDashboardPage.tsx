import { useEffect, useState } from "react";
import { useSellerSession } from "../context/SellerSessionContext";
import TicketCard from "../components/TicketCard";
import { useNavigate } from "react-router-dom";
import type { SellerTicket } from "../types/seller";

export default function SellerDashboardPage() {
  const { session, logout } = useSellerSession();
  const navigate = useNavigate();

  const [tickets, setTickets] = useState<SellerTicket[]>([]);

  useEffect(() => {
    if (!session) {
      navigate("/");
      return;
    }

    setTickets(session.tickets);
  }, [session, navigate]);

  if (!session) return null;

  function handleTicketUpdated(ticketId: string, buyerName: string) {
    setTickets((prev) =>
      prev.map((t) => (t.ticketId === ticketId ? { ...t, buyerName } : t)),
    );
  }

  const total = tickets.length;
  const used = tickets.filter((t) => t.status === "checked_in").length;
  const voided = tickets.filter((t) => t.status === "void").length;
  const available = total - used - voided;

  return (
    <div className="min-h-screen bg-gray-50 p-6 space-y-8">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Mis Tickets</h1>
        <button
          onClick={logout}
          className="text-sm text-red-500 hover:underline"
        >
          Salir
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <SummaryCard label="Total" value={total} />
        <SummaryCard label="Disponibles" value={available} />
        <SummaryCard label="Usados" value={used} />
        <SummaryCard label="Anulados" value={voided} />
      </div>

      {/* Tickets */}
      <div className="space-y-4">
        {tickets.map((ticket) => (
          <TicketCard
            key={ticket.ticketId}
            ticket={ticket}
            onUpdated={handleTicketUpdated}
          />
        ))}
      </div>
    </div>
  );
}

function SummaryCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="bg-white p-4 rounded-xl shadow text-center">
      <p className="text-sm text-gray-500">{label}</p>
      <p className="text-xl font-semibold mt-1">{value}</p>
    </div>
  );
}
