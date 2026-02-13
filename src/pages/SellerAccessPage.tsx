import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { openSellerPack } from "../services/api";
import { useSellerSession } from "../context/SellerSessionContext";
import PinInput from "../components/PinInput";
import { setSellerToken } from "../lib/sellerSession";

export default function SellerAccessPage() {
  const { packCode } = useParams();
  const navigate = useNavigate();
  const { saveSession } = useSellerSession();

  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAccess() {
    if (!packCode) return;
    if (pin.length !== 4) {
      setError("El PIN debe tener 4 dígitos");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const data = await openSellerPack(packCode, pin);

      // 👇 adaptado a la nueva estructura con sellerToken
      saveSession({
        sellerToken: data.sellerSessionToken,
        eventId: data.eventId,
        sellerId: data.sellerId,
        summary: data.summary,
        tickets: data.tickets,
      });

      setSellerToken(data.sellerSessionToken);

      navigate("/dashboard");
    } catch (e: any) {
      setError(e.message || "No se pudo validar el PIN");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-white px-6">
      <div className="bg-white shadow-2xl rounded-3xl p-8 w-full max-w-sm space-y-6 border border-gray-100">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-semibold text-gray-800">
            Acceso vendedor
          </h1>
          <p className="text-sm text-gray-500">Ingresa el PIN que recibiste</p>
        </div>

        <PinInput value={pin} onChange={setPin} />

        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <button
          onClick={handleAccess}
          disabled={loading || pin.length !== 4}
          className="w-full bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white py-3 rounded-xl transition-all duration-200"
        >
          {loading ? "Validando..." : "Acceder"}
        </button>

        <p className="text-xs text-gray-400 text-center">
          Tus tickets estarán disponibles al validar.
        </p>
      </div>
    </div>
  );
}
