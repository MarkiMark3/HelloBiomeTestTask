import MicrobeList from "@/components/MicrobeList";

export default function Home() {
  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold">Microorganism Dashboard</h1>

      <MicrobeList />
    </main>
  );
}
