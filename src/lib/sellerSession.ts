let sellerToken: string | null = null;

export function setSellerToken(token: string) {
  sellerToken = token;
}

export function getSellerToken() {
  return sellerToken;
}

export function clearSellerToken() {
  sellerToken = null;
}
