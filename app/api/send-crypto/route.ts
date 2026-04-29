import { NextResponse } from "next/server";
import { sendDevnetDemoTransfer } from "@/lib/solana-server";

export const runtime = "nodejs";

type Body = {
  recipientAddress?: string;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Body;
    if (
      body.recipientAddress !== undefined &&
      typeof body.recipientAddress !== "string"
    ) {
      return NextResponse.json(
        { error: "recipientAddress must be a string." },
        { status: 400 },
      );
    }

    const signature = await sendDevnetDemoTransfer(body.recipientAddress);

    return NextResponse.json({ signature });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to send transaction.";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}
