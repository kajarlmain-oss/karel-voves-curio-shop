import glock27 from "@/assets/photos/pistole-glock-27.jpg.asset.json";
import remington from "@/assets/photos/kulovnice-remington-700.jpg.asset.json";
import walther from "@/assets/photos/adapter-walther-p22.jpg.asset.json";
import bt from "@/assets/photos/pistole-bt-tsp-a1.jpg.asset.json";
import cmmg from "@/assets/photos/adapter-cmmg-ar15.jpg.asset.json";
import holek from "@/assets/photos/revolver-holek-330.jpg.asset.json";
import arminius from "@/assets/photos/revolver-arminius-hw5.jpg.asset.json";

import type { ConsignmentItem } from "./shop";

export const CONSIGNMENT_ITEMS: ConsignmentItem[] = [
  {
    id: "glock-27",
    type: "Pistole",
    name: "Glock 27",
    caliber: ".40 S&W",
    category: "kratke",
    price: 11500,
    description: "Kompaktní pistole Glock se třemi zásobníky, vhodná ke skrytému nošení.",
    photo: glock27.url,
  },
  {
    id: "remington-700",
    type: "Kulovnice",
    name: "Remington 700 SPS Tactical",
    caliber: ".308 Winchester",
    category: "dlouhe",
    price: 45000,
    description: "Velmi přesná opakovací kulovnice, na fotografii s optikou a dvojnožkou.",
    photo: remington.url,
  },
  {
    id: "bt-tsp-a1",
    type: "Pistole",
    name: "Brugger & Thomet TSP-A1",
    caliber: "9 mm Luger",
    category: "kratke",
    price: 27000,
    description: "Švýcarská samonabíjecí pistole se dvěma zásobníky.",
    photo: bt.url,
  },
  {
    id: "holek-330",
    type: "Revolver",
    name: "Holek 330",
    caliber: ".22 WMR",
    category: "kratke",
    price: 1900,
    description: "Revolver české výroby v ráži .22 Magnum.",
    photo: holek.url,
  },
  {
    id: "arminius-hw5",
    type: "Revolver",
    name: "Arminius HW5",
    caliber: ".22 Long Rifle",
    category: "kratke",
    price: 2400,
    description: "Malorážkový revolver vhodný pro sportovní a rekreační střelbu.",
    photo: arminius.url,
  },
  {
    id: "cmmg-ar15",
    type: "Adaptér",
    name: "CMMG pro zbraně typu AR15",
    caliber: ".22 Long Rifle",
    category: "doplnky",
    price: 6900,
    originalPrice: 7500,
    description: "Adaptér CMMG pro pušky typu AR15 – levný trénink s malorážkovým střelivem.",
    photo: cmmg.url,
  },
  {
    id: "walther-p22",
    type: "Adaptér",
    name: "Walther P 22",
    caliber: ".22 Long Rifle",
    category: "doplnky",
    price: 2100,
    description: "Značeno jako adaptér – hlaveň, závěr a zásobníky Walther P 22.",
    photo: walther.url,
  },
];
