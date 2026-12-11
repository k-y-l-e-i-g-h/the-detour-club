import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <p className="label-caps">Wrong turn</p>
      <h1 className="mt-3 font-serif text-4xl">This page took a detour.</h1>
      <p className="mt-3 text-ink/65">
        It doesn&apos;t exist — or it wandered off to another neighborhood.
      </p>
      <Link href="/" className="btn-primary mt-6">
        Back home
      </Link>
    </div>
  );
}
