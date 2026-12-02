import hero from "@/assets/hero.jpg";
import kosara from "@/assets/kosara.jpg";
import logo from "@/assets/logo.png";
import ozs from "@/assets/ozs.jpg";
import prejPotem from "@/assets/prej-potem.jpg";
import streha from "@/assets/streha.jpg";
import teleskop from "@/assets/teleskop.jpg";
import tlaA from "@/assets/tla-a.jpg";
import tlaB from "@/assets/tla-b.jpg";
import tlaC from "@/assets/tla-c.jpg";

/** Client photos, imported statically so they are hashed under /_next/static. Alt text and captions live in content. */
export const IMG = { hero, kosara, logo, ozs, prejPotem, streha, teleskop, tlaA, tlaB, tlaC } as const;

export type ImgKey = keyof typeof IMG;
