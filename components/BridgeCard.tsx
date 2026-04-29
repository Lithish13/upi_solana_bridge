"use client";

import { useMemo, useState } from "react";
import { connectPhantomWallet, shortAddress } from "@/lib/solana";

type DemoState =
  | "wallet_not_connected"
  | "wallet_connected"
  | "payment_processing"
  | "payment_success"
  | "sending_transaction"
  | "transaction_complete"
  | "error";

export default function BridgeCard() {
  const [amount, setAmount] = useState("");
  const [walletAddress, setWalletAddress] = useState("");
  const [demoState, setDemoState] = useState<DemoState>("wallet_not_connected");
  const [errorMessage, setErrorMessage] = useState("");
  const [txSignature, setTxSignature] = useState("");
  const isProcessing =
    demoState === "payment_processing" || demoState === "sending_transaction";

  const statusMessage = useMemo(() => {
    if (demoState === "wallet_not_connected") return "Wallet not connected";
    if (demoState === "wallet_connected")
      return "Wallet connected. Ready to start payment.";
    if (demoState === "payment_processing")
      return "Payment processing... Please complete UPI approval.";
    if (demoState === "payment_success") return "Payment successful";
    if (demoState === "sending_transaction") return "Sending transaction";
    if (demoState === "transaction_complete")
      return "Transaction complete. Funds sent on Solana Devnet.";
    return errorMessage || "Something went wrong";
  }, [demoState, errorMessage]);

  const handleConnectWallet = async () => {
    setErrorMessage("");
    try {
      const address = await connectPhantomWallet();
      setWalletAddress(address);
      setDemoState("wallet_connected");
    } catch (error) {
      setDemoState("error");
      const message =
        error instanceof Error ? error.message : "Unable to connect wallet";
      setErrorMessage(message);
    }
  };

  const handlePayViaUpi = () => {
    if (!walletAddress) {
      setDemoState("error");
      setErrorMessage("Connect wallet before starting payment.");
      return;
    }

    if (!amount || Number(amount) <= 0) {
      setDemoState("error");
      setErrorMessage("Please enter a valid INR amount.");
      return;
    }

    setErrorMessage("");
    setTxSignature("");
    setDemoState("payment_processing");

    setTimeout(() => {
      setDemoState("payment_success");
      void sendCryptoAfterPayment();
    }, 2000);
  };

  const sendCryptoAfterPayment = async () => {
    setDemoState("sending_transaction");

    try {
      const response = await fetch("/api/send-crypto", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          recipientAddress: walletAddress || undefined,
        }),
      });

      const data = (await response.json()) as { signature?: string; error?: string };
      if (!response.ok || !data.signature) {
        throw new Error(data.error || "Unable to send crypto transaction.");
      }

      setTxSignature(data.signature);
      setDemoState("transaction_complete");
    } catch (error) {
      setDemoState("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to send crypto.",
      );
    }
  };

  return (
    <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 shadow-xl shadow-zinc-200/70">
      <h1 className="text-2xl font-semibold text-zinc-900">UPI Solana Bridge</h1>
      <p className="mt-2 text-sm text-zinc-600">
        Pay in INR via UPI and send a demo Solana Devnet transfer.
      </p>

      <div className="mt-6">
        <label htmlFor="inr-amount" className="mb-2 block text-sm text-zinc-700">
          INR Amount
        </label>
        <input
          id="inr-amount"
          type="number"
          min="1"
          placeholder="e.g. 500"
          value={amount}
          onChange={(event) => setAmount(event.target.value)}
          disabled={isProcessing}
          className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-zinc-900 outline-none ring-0 transition focus:border-zinc-400"
        />
      </div>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={handlePayViaUpi}
          disabled={isProcessing || !walletAddress}
          className="rounded-xl bg-zinc-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-400"
        >
          {demoState === "payment_processing" ? "Processing..." : "Pay via UPI"}
        </button>
        <button
          type="button"
          onClick={handleConnectWallet}
          disabled={isProcessing}
          className="rounded-xl border border-zinc-300 bg-white px-4 py-3 text-sm font-medium text-zinc-900 transition hover:bg-zinc-50 disabled:cursor-not-allowed disabled:bg-zinc-100"
        >
          {walletAddress ? "Wallet Connected" : "Connect Wallet"}
        </button>
      </div>

      {walletAddress ? (
        <p className="mt-4 rounded-lg bg-zinc-100 px-3 py-2 text-sm text-zinc-700">
          Wallet: {shortAddress(walletAddress)}
        </p>
      ) : null}

      <p className="mt-3 text-sm text-zinc-600">
        Connection status:{" "}
        {walletAddress ? "Wallet connected" : "Wallet not connected"}
      </p>
      <p className="mt-2 rounded-lg bg-zinc-100 px-3 py-2 text-sm text-zinc-700">
        {statusMessage}
      </p>

      {txSignature ? (
        <div className="mt-3 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-3 text-xs text-emerald-800">
          <p className="text-sm font-medium text-emerald-900">Transaction sent</p>
          <p className="mt-1 break-all">{txSignature}</p>
          <a
            href={`https://explorer.solana.com/tx/${txSignature}?cluster=devnet`}
            target="_blank"
            rel="noreferrer"
            className="mt-2 inline-block text-emerald-700 underline"
          >
            View on Solana Explorer
          </a>
        </div>
      ) : null}
    </div>
  );
}
