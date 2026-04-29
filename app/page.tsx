import BridgeCard from "@/components/BridgeCard";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-50 px-4 py-12">
      <section className="mx-auto flex min-h-[80vh] w-full max-w-5xl items-center justify-center">
        <BridgeCard />
      </section>
    </main>
  );
}
