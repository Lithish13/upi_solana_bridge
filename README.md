## UPI Solana Bridge

Simple Next.js App Router demo:
- fake UPI payment simulation
- Phantom wallet connection
- Devnet SOL transfer using `@solana/web3.js`

## Getting Started

1) Install dependencies:

```bash
npm install
```

2) Create local env file:

```bash
cp .env.example .env.local
```

3) Add required values in `.env.local`:

```env
SOLANA_SENDER_PRIVATE_KEY=[...]
NEXT_PUBLIC_DEMO_RECIPIENT_WALLET=
```

4) Run dev server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Build Check

```bash
npm run lint
npm run build
```

## Deploy on Vercel (Step-by-step)

1) Push this project to a Git provider (GitHub/GitLab/Bitbucket).
2) Go to [Vercel](https://vercel.com/new) and import the repository.
3) In project settings, add environment variables:
   - `SOLANA_SENDER_PRIVATE_KEY` (required, Production/Preview/Development as needed)
   - `NEXT_PUBLIC_DEMO_RECIPIENT_WALLET` (optional)
4) Keep framework preset as **Next.js**.
5) Build command: `npm run build` (default is fine).
6) Output directory: leave default.
7) Click **Deploy**.

After deployment:
- open your deployed URL
- connect Phantom wallet
- run payment simulation
- verify transaction signature link opens Solana Devnet explorer

## Notes

- API route runs on Node.js runtime (`app/api/send-crypto/route.ts`).
- Never commit real private keys to git.
- Use a Devnet-funded wallet for demo transfers.
