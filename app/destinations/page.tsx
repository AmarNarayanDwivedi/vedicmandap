"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function DestinationsRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/location");
  }, [router]);

  return (
    <div className="min-h-[50vh] bg-[#FAF6EE] flex flex-col items-center justify-center px-4 text-center">
      <p className="font-heading text-2xl text-charcoal mb-3">
        Redirecting to Locations…
      </p>
      <Link
        href="/location"
        className="text-sm font-semibold text-vermilion underline underline-offset-4"
      >
        Click here if you are not redirected automatically
      </Link>
    </div>
  );
}
