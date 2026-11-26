"use client";

import { useMemo, useState } from "react";
import { ReferenceMap, type MapPinData } from "@/components/ReferenceMap";
import { SLOVENIA } from "@/data/slovenia";
import type { Reference, Region, Sector } from "@/data/references";
import type { Content } from "@/lib/types";

interface Props {
  references: readonly Reference[];
  t: Content["referencesPage"];
  initialSector?: Sector;
  initialPlace?: string;
}

type View = "map" | "list";

export function ReferenceExplorer({ references, t, initialSector, initialPlace }: Props) {
  const [view, setView] = useState<View>("map");
  const [region, setRegion] = useState<Region | null>(null);
  const [sector, setSector] = useState<Sector | null>(initialSector ?? null);
  const [place, setPlace] = useState<string | null>(initialPlace ?? null);

  const regions = (["koroska", "stajerska", "drugje"] as const).filter((r) => references.some((x) => x.region === r));
  const sectors = (["javno", "izobrazevanje", "pisarne", "industrija", "trgovina"] as const).filter((s) =>
    references.some((x) => x.sector === s),
  );
  const places = useMemo(() => [...new Set(references.flatMap((r) => (r.place ? [r.place] : [])))], [references]);

  const matches = (r: Reference, ignorePlace = false) =>
    (!region || r.region === region) && (!sector || r.sector === sector) && (ignorePlace || !place || r.place === place);
  const rows = references.filter((r) => matches(r));

  const pins: MapPinData[] = places
    .filter((p) => SLOVENIA.pins[p])
    .map((p) => {
      const here = references.filter((r) => r.place === p);
      const hit = here.filter((r) => matches(r, true));
      return { name: p, count: here.length, names: here.map((r) => r.name), dim: hit.length === 0 };
    });

  const chip = (label: string, on: boolean, set: () => void) => (
    <button type="button" key={label} className="chip" aria-pressed={on} onClick={set}>
      {label}
    </button>
  );

  return (
    <div>
      <div className="explorer__controls" style={{ display: "grid", gap: "1.5rem", marginBottom: "2.5rem" }}>
        <div role="group" aria-label={t.viewLabel} className="chips">
          {chip(t.viewMap, view === "map", () => setView("map"))}
          {chip(t.viewList, view === "list", () => setView("list"))}
        </div>
        <div className="chips" role="group" aria-label={t.filterRegion}>
          {chip(t.all, region === null, () => setRegion(null))}
          {regions.map((r) => chip(t.regions[r], region === r, () => setRegion(region === r ? null : r)))}
        </div>
        <div className="chips" role="group" aria-label={t.filterPlace}>
          {chip(t.all, place === null, () => setPlace(null))}
          {places.map((p) => chip(p, place === p, () => setPlace(place === p ? null : p)))}
        </div>
        {sectors.length ? (
          <div className="chips" role="group" aria-label={t.filterSector}>
            {chip(t.all, sector === null, () => setSector(null))}
            {sectors.map((s) => chip(t.sectors[s], sector === s, () => setSector(sector === s ? null : s)))}
          </div>
        ) : null}
      </div>

      <div className="grid12" style={{ rowGap: "2.5rem" }}>
        {view === "map" ? (
          <div className="explorer__map">
            <ReferenceMap
              pins={pins}
              aria={t.mapAria}
              clientsAt={t.clientsAt}
              active={place}
              onSelect={setPlace}
              hrefBase=""
            />
            <p className="small" style={{ marginTop: "1rem" }}>
              {t.mapHint}
            </p>
          </div>
        ) : null}
        <div className={view === "map" ? "explorer__list explorer__list--side" : "explorer__list"}>
          <p className="small" role="status" style={{ marginBottom: "1rem" }}>
            {rows.length === 1 ? t.resultsOne : t.resultsMany} {rows.length}
          </p>
          <ul className="refs">
            {rows.map((r) => (
              <li key={r.name} className="ref" data-active={place !== null && r.place === place}>
                <span className="ref__name">{r.name}</span>
                <span className="ref__meta">{[r.address, r.place].filter(Boolean).join(", ") || t.noPlace}</span>
                <span className="ref__meta">{r.sector ? t.sectors[r.sector] : r.region ? t.regions[r.region] : ""}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
