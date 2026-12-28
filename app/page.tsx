import { connection } from "next/server";
import { Suspense } from "react";

async function Today() {
  // Render at request time; otherwise the date would be frozen at build time.
  await connection();

  return (
    <p>
      {new Date().toLocaleDateString("en-US", {
        dateStyle: "long",
        timeZone: "Europe/Berlin",
      })}
    </p>
  );
}

export default function Home() {
  const greeting = process.env.NEXT_PUBLIC_GREETING || "Hello from Vercel";

  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8">
      <h1 className="text-3xl font-semibold">{greeting}</h1>
      <Suspense>
        <Today />
      </Suspense>
      <p>Built during the Building with AI agents course.</p>
    </main>
  );
}
