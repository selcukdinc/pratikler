// Pratiklerin soru havuzları (yalnızca betikler ve testler kullanır; istemciye girmez)
import type { PratikSorulari } from "./tipler.ts";
import * as dsp from "./dsp/sorular/index.ts";
import * as fizik from "./fizik/sorular/index.ts";
import * as ayrik from "./ayrik/sorular/index.ts";
import * as fpga from "./fpga/sorular/index.ts";
import * as girisimcilik from "./girisimcilik/sorular/index.ts";
import * as kimya from "./kimya/sorular/index.ts";
import * as tipElektronigi from "./tip-elektronigi/sorular/index.ts";
import * as isIngilizcesi from "./is-ingilizcesi/sorular/index.ts";
import * as biyomedikal from "./biyomedikal/sorular/index.ts";
import * as sinif6Turkce from "./sinif6-turkce/sorular/index.ts";
import * as isletme from "./isletme/sorular/index.ts";
import * as git from "./git/sorular/index.ts";
import * as sifreleme from "./sifreleme/sorular/index.ts";
import * as agile from "./agile/sorular/index.ts";
import * as backlog from "./backlog/sorular/index.ts";
import * as aydinlatma from "./aydinlatma/sorular/index.ts";
import * as enerjiDagitimi from "./enerji-dagitimi/sorular/index.ts";
import * as programlama from "./programlama/sorular/index.ts";
import * as armoni from "./armoni/sorular/index.ts";
import * as ysa from "./ysa/sorular/index.ts";
import * as vlsi from "./vlsi/sorular/index.ts";
import * as kalite from "./kalite/sorular/index.ts";

export const SORULAR: Record<string, PratikSorulari> = {
  "tip-elektronigi": tipElektronigi,
  biyomedikal,
  "is-ingilizcesi": isIngilizcesi,
  isletme,
  kimya,
  dsp,
  fizik,
  ayrik,
  fpga,
  girisimcilik,
  "sinif6-turkce": sinif6Turkce,
  git,
  sifreleme,
  agile,
  backlog,
  programlama,
  "enerji-dagitimi": enerjiDagitimi,
  aydinlatma,
  armoni,
  ysa,
  vlsi,
  kalite,
};
