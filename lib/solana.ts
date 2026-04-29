export type PhantomProvider = {
  isPhantom?: boolean;
  connect: () => Promise<{ publicKey: { toString: () => string } }>;
};

declare global {
  interface Window {
    solana?: PhantomProvider;
  }
}

export async function connectPhantomWallet(): Promise<string> {
  if (typeof window === "undefined") {
    throw new Error("Wallet connection is only available in the browser.");
  }

  const provider = window.solana;
  if (!provider?.isPhantom) {
    throw new Error("Phantom wallet not found. Please install Phantom.");
  }

  const response = await provider.connect();
  return response.publicKey.toString();
}

export function shortAddress(address: string): string {
  if (address.length < 10) {
    return address;
  }

  return `${address.slice(0, 4)}...${address.slice(-4)}`;
}
