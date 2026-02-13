import { getSellerToken, clearSellerToken } from "./sellerSession";

const SUPABASE_FUNCTIONS_URL = import.meta.env.VITE_SUPABASE_FUNCTIONS_URL;

console.log("SUPABASE_FUNCTIONS_URL", SUPABASE_FUNCTIONS_URL);

export async function callFunction<T>(
  functionName: string,
  body: any,
): Promise<T> {
  const token = getSellerToken();
  console.log("token", token);

  const res = await fetch(`${SUPABASE_FUNCTIONS_URL}/${functionName}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      ...(token && {
        Authorization: `Bearer ${token}`,
      }),
    },
    body: JSON.stringify(body),
  });

  if (res.status === 401) {
    clearSellerToken();
    throw new Error("Session expired");
  }

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || "Request failed");
  }

  return data;
}
