export type Passage = {
  id: string;
  theme: string;
  motsCles: string[];
  texte: string;
};

export type Ressource = {
  id: string;
  titre: string;
  genre: string;
  annee: number;
  date: string;
  source: string;
  passages: Passage[];
};

export type Usage = "pedagogique" | "culturel" | "commercial";

export type Declaration = {
  organisme: string;
  projet: string;
  usage: Usage;
  canal: string;
  dureeMois: number;
  questionsEstimees: number;
};

export type LignePrix = { poste: "contenus" | "technique" | "service"; centimes: number };

export type Accord = {
  version: 1;
  numero: string;
  horodatage: string;
  statut: "demonstration";
  ressources: { id: string; titre: string; date: string; source: string }[];
  declaration: Declaration;
  conditions: string[];
  prixEstime: LignePrix[];
  empreinte: string;
};

export type Statut =
  | "source"
  | "non-autorise"
  | "hors-date"
  | "anachronisme"
  | "silence";

export type Reponse = {
  statut: Statut;
  ressource?: Ressource;
  passage?: Passage;
  explication: string;
};

export type Interaction = {
  horodatage: string;
  question: string;
  anneeLimite: number;
  statut: Statut;
  ressourceId?: string;
  passageId?: string;
};
