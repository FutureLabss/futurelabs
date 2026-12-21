"use client";

import Link from "next/link";
import { Suspense, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { resolveLegacyCourse } from "@/data/courses";

function Redirect() {
  const params = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    // The old value was JSON-quoted: ?course="Web Development"
    const raw = params.get("course");
    let name = raw;
    try {
      if (raw) name = JSON.parse(raw);
    } catch {
      /* plain string */
    }
    const slug = resolveLegacyCourse(typeof name === "string" ? name : null);
    router.replace(slug ? `/academy/${slug}` : "/academy");
  }, [params, router]);

  return null;
}

export default function LegacyCourseRedirect() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-3 p-6 text-center">
      <p className="text-gray-600">Taking you to the course…</p>
      <Link href="/academy" className="font-semibold text-[#F57F20] underline">
        Browse all courses
      </Link>
      <Suspense fallback={null}>
        <Redirect />
      </Suspense>
    </main>
  );
}
