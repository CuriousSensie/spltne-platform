import type { Metadata } from "next";
import type { ReactNode } from "react";
import { NextSteps } from "@spletne/next-steps";
import { submitRequest } from "@/app/next-steps/actions";
import { content as t } from "@/content";
import { nextStepsOptions } from "@/lib/next-steps";

import localFont from "next/font/local";
import { Icon, Links, external } from "@/components/ui";
import "./site.css";
const news = localFont({ src: "../fonts/newsreader.woff2", variable: "--news", weight: "200 800" });
const source = localFont({ src: "../fonts/source.woff2", variable: "--source", weight: "200 900" });

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  ...t.meta,
  robots: { index: false, follow: false, nocache: true },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const { office: o, brand: b, photos: p } = t;
  return (
    <html lang="sl" className={news.variable + " " + source.variable}>
      <body>
        <a className="skip" href="#vsebina">
          {b.skip}
        </a>
        <header data-wordmark="Parish website has no logo" id="vrh">
          <div className="wrap head">
            <a className="wordmark" href="/">
              <Icon name="cross" size={35} />
              {b.name}
            </a>
            <a className="call" href={"tel:" + o.tel} data-track>
              <Icon name="phone" />
              {o.phone}
            </a>
          </div>
        </header>
        <main id="vsebina">{children}</main>
        <footer className="foot">
          <div className="wrap">
            <div className="end">
              <div>
                <h3>{b.name}</h3>
                <p>
                  {o.address}
                  <br />
                  {o.town}
                </p>
                <a href={"tel:" + o.tel}>{o.phone}</a>
                <br />
                <a href={"mailto:" + o.email}>{o.email}</a>
              </div>
              <Links t={t} />
            </div>
            <div className="credits">
              <details>
                <summary>{p.credits}</summary>
                <p>{p.note}</p>
                {p.authors.map((a) => (
                  <div key={a.title}>
                    <a href={external(a.url)}>{a.title}</a> · {a.author}
                    {a.license && (
                      <>
                        {" "}
                        · <a href={external(a.licenseUrl)}>{a.license}</a>
                      </>
                    )}
                  </div>
                ))}
              </details>
              <a href="#vrh">{b.top} ↑</a>
            </div>
          </div>
        </footer>
        {/* Our fixed "next steps" block (delete / reserve), the same on every preview. Keep it last, after the footer. */}
        <NextSteps options={nextStepsOptions} submit={submitRequest} />
      </body>
    </html>
  );
}
