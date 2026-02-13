import { callFunction } from "../lib/api";
import type { OpenSellerPackResponse } from "../types/seller";

export async function openSellerPack(packCode: string, pin: string) {
  return callFunction<OpenSellerPackResponse>("open_seller_pack", {
    packCode,
    pin,
  });
}

export async function assignTicketName(
  ticketId: string,
  buyerName: string,
  buyerEmail?: string,
) {
  return callFunction("assign_ticket_name", {
    ticketId,
    buyerName,
    buyerEmail,
  });
}
