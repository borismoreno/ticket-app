import { useState, useRef } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { assignTicketName } from "../services/api";
import { useSellerSession } from "../context/SellerSessionContext";

export default function TicketCard({ ticket }: any) {
  const { session, updateTicket } = useSellerSession();
  const qrRef = useRef<HTMLDivElement>(null);
  const [name, setName] = useState(ticket.buyerName || "");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const isAvailable = ticket.status === "issued";

  async function handleAssign() {
    try {
      setLoading(true);
      setError("");

      await assignTicketName(ticket.ticketId, name.trim());

      setSuccess(true);

      // 👇 actualizar estado global
      updateTicket(ticket.ticketId, {
        buyerName: name,
      });

      setTimeout(() => setSuccess(false), 2000);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  function downloadQR() {
    const canvas = qrRef.current?.querySelector("canvas");
    if (!canvas) return;

    const url = canvas.toDataURL("image/png");
    const link = document.createElement("a");
    link.href = url;
    link.download = `ticket-${ticket.publicCode}.png`;
    link.click();
  }

  function shareWhatsApp() {
    const message = `
🎟 Evento: ${session!.eventId ?? "Evento"}
👤 Asistente: ${name}
🎫 Código: ${ticket.publicCode}

Presenta este QR en el acceso.
  `;

    const url = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  }

  return (
    <div className="bg-white p-6 rounded-2xl shadow space-y-4 relative">
      {success && (
        <div className="absolute top-2 right-2 text-green-600 text-sm">
          ✔ Guardado
        </div>
      )}

      <div className="flex justify-between items-center">
        <p className="font-semibold">{ticket.publicCode}</p>
        <span className="text-sm text-gray-500">{ticket.status}</span>
      </div>

      {isAvailable && (
        <>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Nombre del asistente"
            className="w-full border p-3 rounded-lg"
          />

          <button
            onClick={handleAssign}
            disabled={loading}
            className="w-full bg-indigo-600 text-white py-2 rounded-lg disabled:opacity-50"
          >
            {loading ? "Guardando..." : "Asignar"}
          </button>

          {error && <p className="text-red-500 text-sm">{error}</p>}
        </>
      )}

      {ticket.status !== "void" && (
        <>
          <div ref={qrRef} className="flex justify-center pt-4">
            <QRCodeCanvas value={ticket.qrToken} size={140} />
          </div>
          <button
            onClick={downloadQR}
            className="w-full border border-indigo-600 text-indigo-600 py-2 rounded-lg"
          >
            Descargar QR
          </button>
          <button
            onClick={shareWhatsApp}
            className="w-full bg-green-500 text-white py-2 rounded-lg"
          >
            Compartir por WhatsApp
          </button>
        </>
      )}
    </div>
  );
}
// import { useState } from "react";
// import { QRCodeCanvas } from "qrcode.react";
// import { assignTicketName } from "../services/api";
// // import { useSellerSession } from "../context/SellerSessionContext";
// import type { SellerTicket } from "../types/seller";

// type Props = {
//   ticket: SellerTicket;
//   onUpdated: (ticketId: string, buyerName: string) => void;
// };

// export default function TicketCard({ ticket, onUpdated }: Props) {
//   //   const { session } = useSellerSession();

//   const [name, setName] = useState(ticket.buyerName || "");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const isAvailable = ticket.status === "issued";

//   async function handleAssign() {
//     if (!name.trim()) {
//       setError("Ingresa un nombre");
//       return;
//     }

//     try {
//       setLoading(true);
//       setError("");

//       await assignTicketName(ticket.ticketId, name.trim());

//       onUpdated(ticket.ticketId, name.trim());
//     } catch (e: any) {
//       setError(e.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   return (
//     <div className="bg-white p-6 rounded-2xl shadow space-y-4">
//       <div className="flex justify-between items-center">
//         <p className="font-semibold">{ticket.publicCode}</p>
//         <span className="text-sm text-gray-500 capitalize">
//           {ticket.status}
//         </span>
//       </div>

//       {isAvailable && (
//         <>
//           <input
//             value={name}
//             onChange={(e) => setName(e.target.value)}
//             placeholder="Nombre del asistente"
//             className="w-full border p-3 rounded-lg"
//           />

//           {error && <p className="text-red-500 text-sm">{error}</p>}

//           <button
//             onClick={handleAssign}
//             disabled={loading}
//             className="w-full bg-indigo-600 text-white py-2 rounded-lg disabled:opacity-50"
//           >
//             {loading ? "Asignando..." : "Asignar"}
//           </button>
//         </>
//       )}

//       {ticket.status !== "void" && (
//         <div className="flex justify-center pt-4">
//           <QRCodeCanvas value={ticket.qrToken} size={140} />
//         </div>
//       )}
//     </div>
//   );
// }
