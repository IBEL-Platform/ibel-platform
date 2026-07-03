import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex min-h-screen items-center justify-center bg-slate-50">
        <h1 className="text-4xl font-bold text-slate-800">
          Welcome to IBEL
        </h1>
      </main>
    </>
  );
}
