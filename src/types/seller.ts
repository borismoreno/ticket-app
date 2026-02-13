export type SellerTicket = {
  ticketId: string;
  status: string;
  qrToken: string;
  publicCode: string;
  buyerName: string | null;
  buyerEmail: string | null;
  claimedAt: string | null;
  issuedAt: string;
  allocationId: string;
};

export type OpenSellerPackResponse = {
  ok: true;
  sellerSessionToken: string;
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
