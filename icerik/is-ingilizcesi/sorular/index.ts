import type { Konu, Soru } from "../../tipler.ts";
import { unite1 } from "./unite-1.ts";
import { unite2 } from "./unite-2.ts";
import { unite3 } from "./unite-3.ts";
import { unite4 } from "./unite-4.ts";
import { unite5 } from "./unite-5.ts";
import { unite6, unite7, unite8 } from "./unite-6-8.ts";
import { unite9, unite10, unite11 } from "./unite-9-11.ts";
import { unite12, unite13, unite14 } from "./unite-12-14.ts";

// Her ünite tek konu; konu kimliği ie-u<ünite>
export const konular: Konu[] = [
  { id: "ie-u1", baslik: "Electric Motors & Motor Drives", hafta: 1, sira: 1 },
  { id: "ie-u2", baslik: "Electric Vehicles & Charging Systems", hafta: 2, sira: 1 },
  { id: "ie-u3", baslik: "Embedded Systems & IoT", hafta: 3, sira: 1 },
  { id: "ie-u4", baslik: "Solar Energy Systems", hafta: 4, sira: 1 },
  { id: "ie-u5", baslik: "Job Ads & Applications", hafta: 5, sira: 1 },
  { id: "ie-u6", baslik: "Power Electronics", hafta: 6, sira: 1 },
  { id: "ie-u7", baslik: "Battery Technologies", hafta: 7, sira: 1 },
  { id: "ie-u8", baslik: "Wireless Communication Systems", hafta: 8, sira: 1 },
  { id: "ie-u9", baslik: "Smart Grids", hafta: 9, sira: 1 },
  { id: "ie-u10", baslik: "Industrial Automation & PLCs", hafta: 10, sira: 1 },
  { id: "ie-u11", baslik: "Robotics", hafta: 11, sira: 1 },
  { id: "ie-u12", baslik: "Cybersecurity in Industrial Control Systems", hafta: 12, sira: 1 },
  { id: "ie-u13", baslik: "Biomedical Instrumentation", hafta: 13, sira: 1 },
  { id: "ie-u14", baslik: "Artificial Intelligence in Electrical Engineering", hafta: 14, sira: 1 },
];

export const sorular: Soru[] = [...unite1, ...unite2, ...unite3, ...unite4, ...unite5, ...unite6, ...unite7, ...unite8, ...unite9, ...unite10, ...unite11, ...unite12, ...unite13, ...unite14];
