import Link from "next/link";

// Page d'accueil du quiz.
export default function Home() {
  return (
    <main className="flex min-h-full flex-1 flex-col items-center justify-center bg-zinc-50 px-6 py-16 text-center">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Bienvenue au Quiz de la Nuit de l'Info 2026
      </h1>
      <p className="mt-4 max-w-md text-zinc-600">
        Teste tes connaissances sur la Nuit de l'Info avec trois questions rapides.
      </p>
      <Link
        href="/quiz"
        className="mt-8 rounded-full bg-zinc-900 px-6 py-3 text-white transition-colors hover:bg-zinc-700"
      >
        Commencer le quiz
      </Link>
    </main>
  );
}
