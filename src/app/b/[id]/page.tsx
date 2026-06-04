import Link from "next/link";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function BoardPage({ params }: Props) {
  const { id } = await params;
  return (
    <main className="min-h-dvh flex flex-col">
      <header className="px-4 py-3 flex items-center justify-between border-b border-neutral-100">
        <div className="flex items-center gap-3">
          <Link href="/" className="font-semibold tracking-tight">Tangram</Link>
          <span className="text-neutral-300">/</span>
          <span className="text-sm text-neutral-500 font-mono">{id}</span>
        </div>
        <div className="text-sm text-neutral-400">Editor coming soon</div>
      </header>
      <section className="flex-1 grid place-items-center text-neutral-400 text-sm">
        Canvas
      </section>
    </main>
  );
}
