import type { Metadata } from "next";
import type { ReactNode } from "react";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic"; // content is fetched per request (cached by tag), never at build

export async function generateMetadata(): Promise<Metadata> {
  const t = await getContent();
  return {
    title: t.meta.title,
    description: t.meta.description,
    robots: { index: false, follow: false, nocache: true },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="sl">
      <body>{children}</body>
    </html>
  );
}
