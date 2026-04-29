import {
  Connection,
  Keypair,
  LAMPORTS_PER_SOL,
  PublicKey,
  SystemProgram,
  Transaction,
  sendAndConfirmTransaction,
} from "@solana/web3.js";

const DEVNET_RPC_URL = "https://api.devnet.solana.com";
const DEMO_SOL_AMOUNT = 0.001;

function getSenderKeypair(): Keypair {
  const raw = process.env.SOLANA_SENDER_PRIVATE_KEY;
  if (!raw) {
    throw new Error("Missing SOLANA_SENDER_PRIVATE_KEY in environment.");
  }

  let secretKey: Uint8Array;
  try {
    const parsed = JSON.parse(raw) as number[];
    secretKey = Uint8Array.from(parsed);
  } catch {
    throw new Error(
      "SOLANA_SENDER_PRIVATE_KEY must be a JSON array of numbers.",
    );
  }

  return Keypair.fromSecretKey(secretKey);
}

function getRecipient(recipientAddress?: string): PublicKey {
  if (recipientAddress) {
    return new PublicKey(recipientAddress);
  }

  const fallback = process.env.NEXT_PUBLIC_DEMO_RECIPIENT_WALLET;
  if (!fallback) {
    throw new Error(
      "No recipient wallet found. Connect wallet or set NEXT_PUBLIC_DEMO_RECIPIENT_WALLET.",
    );
  }

  return new PublicKey(fallback);
}

export async function sendDevnetDemoTransfer(recipientAddress?: string) {
  const connection = new Connection(DEVNET_RPC_URL, "confirmed");
  const sender = getSenderKeypair();
  const recipient = getRecipient(recipientAddress);

  const transaction = new Transaction().add(
    SystemProgram.transfer({
      fromPubkey: sender.publicKey,
      toPubkey: recipient,
      lamports: Math.round(DEMO_SOL_AMOUNT * LAMPORTS_PER_SOL),
    }),
  );

  const signature = await sendAndConfirmTransaction(connection, transaction, [
    sender,
  ]);

  return signature;
}
