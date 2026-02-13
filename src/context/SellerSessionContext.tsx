import { createContext, useContext, useState } from "react";
import type { SellerTicket } from "../types/seller";

type SellerSession = {
  sellerToken: string;
  eventId: string;
  sellerId: string;
  summary: {
    total: number;
    available: number;
    used: number;
    voided: number;
  };
  tickets: SellerTicket[];
};

type SellerSessionContextType = {
  session: SellerSession | null;
  saveSession: (data: SellerSession) => void;
  logout: () => void;
  updateTicket: (
    ticketId: string,
    updates: Partial<SellerSession["tickets"][number]>,
  ) => void;
};

const SellerSessionContext = createContext<SellerSessionContextType | null>(
  null,
);

export function SellerSessionProvider({ children }: any) {
  const [session, setSession] = useState<SellerSession | null>(() => {
    const saved = localStorage.getItem("sellerSession");
    return saved ? JSON.parse(saved) : null;
  });

  function saveSession(data: SellerSession) {
    localStorage.setItem("sellerSession", JSON.stringify(data));
    setSession(data);
  }

  function logout() {
    localStorage.removeItem("sellerSession");
    setSession(null);
  }

  function updateTicket(
    ticketId: string,
    updates: Partial<SellerSession["tickets"][number]>,
  ) {
    if (!session) return;

    const updatedTickets = session.tickets.map((t) =>
      t.ticketId === ticketId ? { ...t, ...updates } : t,
    );

    const newSession = {
      ...session,
      tickets: updatedTickets,
    };

    localStorage.setItem("sellerSession", JSON.stringify(newSession));
    setSession(newSession);
  }

  return (
    <SellerSessionContext.Provider
      value={{ session, saveSession, logout, updateTicket }}
    >
      {children}
    </SellerSessionContext.Provider>
  );
}

export function useSellerSession() {
  const ctx = useContext(SellerSessionContext);
  if (!ctx) {
    throw new Error("useSellerSession must be used inside Provider");
  }
  return ctx;
}
