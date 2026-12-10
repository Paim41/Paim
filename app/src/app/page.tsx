export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-3xl flex-col justify-center gap-6 px-6 py-16 text-slate-950">
      <p className="text-sm font-medium text-slate-600">Development preview</p>
      <h1 className="text-5xl font-semibold tracking-tight sm:text-6xl">PAIM OS</h1>
      <p className="text-lg text-slate-700">Foundation initialized.</p>
      <a
        className="w-fit rounded-sm text-base font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-700"
        href="https://portfolio.paim.my"
      >
        Visit PaimLand portfolio
      </a>
    </main>
  );
}
