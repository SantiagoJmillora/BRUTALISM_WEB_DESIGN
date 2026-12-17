/**
 * Photo credits for every project whose images appear on the site (CLAUDE.md §3.3, §11).
 * Source: the project pages on opusestudio.com (checked 2026-11-12), see docs/assets-credits.md.
 * `photographers` is empty when the OPUS page names none: the credit then points to that page.
 */
export type PhotoCredit = {
  project: string;
  photographers: string[];
  source: string;
};

export const photoCredits: PhotoCredit[] = [
  {
    project: "Plaza de la Libertad, Medellín",
    photographers: ["Llano (2024)", "Sergio Gómez (2010)"],
    source: "http://opusestudio.com/arqplaza-de-la-libertad",
  },
  {
    project: "MOVA, Medellín",
    photographers: [],
    source: "http://opusestudio.com/arqmova",
  },
  {
    project: "Casa La Pausa, Carmen de Viboral",
    photographers: ["Isaac Ramírez"],
    source: "http://opusestudio.com/arq-la-pausa",
  },
  {
    project: "Forum UdeM, Medellín",
    photographers: [],
    source: "http://opusestudio.com/arqudem",
  },
  {
    project: "Auditorio La Enseñanza, Medellín",
    photographers: [],
    source: "http://opusestudio.com/arqauditorio-enseanza",
  },
  {
    project: "CEFE Las Cometas, Bogotá",
    photographers: [],
    source: "http://opusestudio.com/arqcefe-las-cometas",
  },
  {
    project: "Albarrada de Mompox",
    photographers: [],
    source: "http://opusestudio.com/mompox-1",
  },
  {
    project: "Hospital Tatamá, Pereira",
    photographers: [],
    source: "http://opusestudio.com/arqtatam",
  },
  {
    project: "Distrito Vera, Medellín",
    photographers: [],
    source: "http://opusestudio.com/distrito-vera",
  },
];
