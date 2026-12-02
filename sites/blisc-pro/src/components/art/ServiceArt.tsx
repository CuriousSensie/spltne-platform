import type { ServiceKey } from "@/lib/site";
import { AftermathArt } from "./AftermathArt";
import { BusinessArt } from "./BusinessArt";
import { FloorsArt } from "./FloorsArt";
import { GeneralArt } from "./GeneralArt";
import { ResidentialArt } from "./ResidentialArt";
import { WindowsArt } from "./WindowsArt";

const ART: Record<ServiceKey, () => React.JSX.Element> = {
  business: BusinessArt,
  residential: ResidentialArt,
  general: GeneralArt,
  windows: WindowsArt,
  floors: FloorsArt,
  aftermath: AftermathArt,
};

export function ServiceArt({ k }: { k: ServiceKey }) {
  const Art = ART[k];
  return <Art />;
}
