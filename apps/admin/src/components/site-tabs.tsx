import Link from "next/link";

/** Sub-navigation shared by the pages of one site. */
export function SiteTabs({ slug, current }: { slug: string; current: "overview" | "texts" }) {
  const tabs = [
    { id: "overview", label: "Overview", href: `/sites/${slug}` },
    { id: "texts", label: "Texts", href: `/sites/${slug}/content` },
  ] as const;
  return (
    <nav className="tabs" aria-label="Site sections">
      {tabs.map((t) => (
        <Link key={t.id} href={t.href} aria-current={t.id === current ? "page" : undefined}>{t.label}</Link>
      ))}
    </nav>
  );
}
