import Link from "next/link";
import { StreetSign } from "@/components/arcade/StreetSign";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-lg flex-col items-center justify-center px-4 text-center">
      <StreetSign tone="red">WRONG TURN</StreetSign>
      <h1 className="mt-4 font-display text-4xl leading-none">
        THIS PAGE TOOK
        <br />A DETOUR
      </h1>
      <p className="mt-3 text-asphalt/65">
        It doesn&apos;t exist — or it wandered off to another neighborhood.
      </p>
      <Link href="/" className="btn-primary mt-6">
        BACK HOME →
      </Link>
    </div>
  );
}
