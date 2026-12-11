/**
 * Central, typed journal registry. This is the ONLY place base journals are defined.
 * Link status meanings:
 *  - "verified": confirmed by search result, publisher navigation or a direct HTTP 200 check (date in verifiedOn)
 *  - "pending":  best publisher-specific path, but the site blocks automated checks; manual confirmation pending
 * The app never claims to detect remote link errors (cross-origin pages cannot be inspected).
 */
export type CategoryId = "general" | "pediatrics" | "basic" | "public";

export const CATEGORIES: { id: CategoryId; label: string; short: string }[] = [
  { id: "general", label: "General Medicine and Clinical Research", short: "General Medicine" },
  { id: "pediatrics", label: "Pediatrics and Child Health", short: "Pediatrics" },
  { id: "basic", label: "Basic Science, Genomics and Translational Research", short: "Basic Science" },
  { id: "public", label: "Public Health and Evidence-Based Medicine", short: "Public Health" },
];

export type LinkStatus = "verified" | "pending";
export type Motif = "pulse" | "helix" | "cells" | "grid" | "orbit" | "waves" | "lattice" | "rings";

export interface Journal {
  id: string;
  name: string;
  shortName: string;
  category: CategoryId;
  specialties: string[];
  publisher: string;
  homepage: string;
  latestUrl: string;
  currentIssueUrl: string;
  latestStatus: LinkStatus;
  currentStatus: LinkStatus;
  verifiedOn: string;
  /** Optional officially licensed cover image (https). Lazy loaded; falls back to illustrative art on error. */
  coverImage?: string;
  cover: { bg: string; ink: string; accent: string; motif: Motif };
  custom?: boolean;
}

const V = "2026-12-11";
type Seed = Omit<Journal, "verifiedOn" | "latestStatus" | "currentStatus"> & { l?: LinkStatus; c?: LinkStatus };
const ok: LinkStatus = "verified";
const pend: LinkStatus = "pending";

const seeds: Seed[] = [
  { id: "nejm", name: "New England Journal of Medicine", shortName: "NEJM", category: "general", specialties: ["Internal Medicine", "Clinical Trials", "Cardiology", "Oncology"], publisher: "Massachusetts Medical Society", homepage: "https://www.nejm.org/", latestUrl: "https://www.nejm.org/toc/nejm/recently-published", currentIssueUrl: "https://www.nejm.org/toc/nejm/current", l: ok, c: ok, cover: { bg: "#7a1f24", ink: "#fbf4ea", accent: "#e3b26b", motif: "pulse" } },
  { id: "lancet", name: "The Lancet", shortName: "Lancet", category: "general", specialties: ["Internal Medicine", "Global Health", "Clinical Trials"], publisher: "Elsevier", homepage: "https://www.thelancet.com/", latestUrl: "https://www.thelancet.com/journals/lancet/onlinefirst", currentIssueUrl: "https://www.thelancet.com/journals/lancet/issue/current", l: pend, c: pend, cover: { bg: "#1f3a5f", ink: "#f6f1e7", accent: "#e07a3f", motif: "rings" } },
  { id: "bmj", name: "The BMJ", shortName: "BMJ", category: "general", specialties: ["Internal Medicine", "Evidence-Based Medicine", "Primary Care"], publisher: "BMJ", homepage: "https://www.bmj.com/", latestUrl: "https://www.bmj.com/research/research", currentIssueUrl: "https://www.bmj.com/content/", l: ok, c: ok, cover: { bg: "#2b4c7e", ink: "#ffffff", accent: "#9fc6e7", motif: "grid" } },
  { id: "jama", name: "JAMA", shortName: "JAMA", category: "general", specialties: ["Internal Medicine", "Clinical Trials", "Health Policy"], publisher: "American Medical Association", homepage: "https://jamanetwork.com/journals/jama", latestUrl: "https://jamanetwork.com/journals/jama/newonline", currentIssueUrl: "https://jamanetwork.com/journals/jama/currentissue", l: ok, c: ok, cover: { bg: "#efe6d2", ink: "#7d1d22", accent: "#2d2a26", motif: "lattice" } },
  { id: "annals", name: "Annals of Internal Medicine", shortName: "Annals", category: "general", specialties: ["Internal Medicine", "Clinical Guidelines", "Evidence-Based Medicine"], publisher: "American College of Physicians", homepage: "https://www.acpjournals.org/journal/aim", latestUrl: "https://www.acpjournals.org/toc/aim/0/0", currentIssueUrl: "https://www.acpjournals.org/toc/aim/current", l: pend, c: pend, cover: { bg: "#2f5d50", ink: "#f4efe3", accent: "#d8c27a", motif: "waves" } },
  { id: "mayo", name: "Mayo Clinic Proceedings", shortName: "Mayo Proc", category: "general", specialties: ["Internal Medicine", "Cardiology", "Clinical Practice"], publisher: "Elsevier", homepage: "https://www.mayoclinicproceedings.org/", latestUrl: "https://www.mayoclinicproceedings.org/inpress", currentIssueUrl: "https://www.mayoclinicproceedings.org/current", l: pend, c: pend, cover: { bg: "#123a63", ink: "#f2f5f8", accent: "#c9a35a", motif: "orbit" } },
  { id: "nejm-evidence", name: "NEJM Evidence", shortName: "NEJM Evid", category: "general", specialties: ["Clinical Trials", "Evidence-Based Medicine", "Biostatistics"], publisher: "Massachusetts Medical Society", homepage: "https://evidence.nejm.org/", latestUrl: "https://evidence.nejm.org/toc/evid/recently-published", currentIssueUrl: "https://evidence.nejm.org/toc/evid/current", l: ok, c: pend, cover: { bg: "#f3ece1", ink: "#8a2430", accent: "#397c78", motif: "grid" } },

  { id: "pediatrics", name: "Pediatrics", shortName: "Pediatrics", category: "pediatrics", specialties: ["Pediatrics", "Neonatology", "Adolescent Health"], publisher: "American Academy of Pediatrics", homepage: "https://publications.aap.org/pediatrics/", latestUrl: "https://publications.aap.org/pediatrics/online-first", currentIssueUrl: "https://publications.aap.org/pediatrics/issue", l: ok, c: ok, cover: { bg: "#0f5c7a", ink: "#f7fbfc", accent: "#f2b84b", motif: "cells" } },
  { id: "adc", name: "Archives of Disease in Childhood", shortName: "ADC", category: "pediatrics", specialties: ["Pediatrics", "Child Health", "Neonatology"], publisher: "BMJ", homepage: "https://adc.bmj.com/", latestUrl: "https://adc.bmj.com/content/early/recent", currentIssueUrl: "https://adc.bmj.com/content/current", l: ok, c: ok, cover: { bg: "#5b3a6e", ink: "#f8f2fb", accent: "#e8b4c8", motif: "rings" } },
  { id: "acta", name: "Acta Paediatrica", shortName: "Acta Paed", category: "pediatrics", specialties: ["Pediatrics", "Neonatology", "Child Development"], publisher: "Wiley", homepage: "https://onlinelibrary.wiley.com/journal/16512227", latestUrl: "https://onlinelibrary.wiley.com/toc/16512227/0/0", currentIssueUrl: "https://onlinelibrary.wiley.com/toc/16512227/current", l: ok, c: ok, cover: { bg: "#e9efe4", ink: "#2c4a3b", accent: "#c86b4a", motif: "waves" } },
  { id: "jama-peds", name: "JAMA Pediatrics", shortName: "JAMA Peds", category: "pediatrics", specialties: ["Pediatrics", "Adolescent Health", "Clinical Trials"], publisher: "American Medical Association", homepage: "https://jamanetwork.com/journals/jamapediatrics", latestUrl: "https://jamanetwork.com/journals/jamapediatrics/newonline", currentIssueUrl: "https://jamanetwork.com/journals/jamapediatrics/currentissue", l: ok, c: ok, cover: { bg: "#efe3cf", ink: "#1d5a73", accent: "#7d1d22", motif: "lattice" } },
  { id: "jpeds", name: "The Journal of Pediatrics", shortName: "J Pediatr", category: "pediatrics", specialties: ["Pediatrics", "Neonatology", "Child Health"], publisher: "Elsevier", homepage: "https://www.jpeds.com/", latestUrl: "https://www.jpeds.com/inpress", currentIssueUrl: "https://www.jpeds.com/current", l: pend, c: pend, cover: { bg: "#3c6e8f", ink: "#fbfaf6", accent: "#f0cf8a", motif: "orbit" } },
  { id: "lancet-child", name: "The Lancet Child & Adolescent Health", shortName: "Lancet Child", category: "pediatrics", specialties: ["Pediatrics", "Adolescent Health", "Global Health"], publisher: "Elsevier", homepage: "https://www.thelancet.com/journals/lanchi/home", latestUrl: "https://www.thelancet.com/journals/lanchi/onlinefirst", currentIssueUrl: "https://www.thelancet.com/journals/lanchi/issue/current", l: pend, c: pend, cover: { bg: "#d9673b", ink: "#fff8f0", accent: "#1f3a5f", motif: "rings" } },
  { id: "ped-res", name: "Pediatric Research", shortName: "Pediatr Res", category: "pediatrics", specialties: ["Pediatrics", "Neonatology", "Translational Research"], publisher: "Springer Nature", homepage: "https://www.nature.com/pr/", latestUrl: "https://www.nature.com/pr/articles?sort=PubDate", currentIssueUrl: "https://www.nature.com/pr/current-issue", l: ok, c: ok, cover: { bg: "#24414f", ink: "#eef5f4", accent: "#7fc0b4", motif: "cells" } },

  { id: "nature", name: "Nature", shortName: "Nature", category: "basic", specialties: ["Multidisciplinary Science", "Genomics", "Neuroscience"], publisher: "Springer Nature", homepage: "https://www.nature.com/nature/", latestUrl: "https://www.nature.com/nature/articles", currentIssueUrl: "https://www.nature.com/nature/current-issue", l: ok, c: ok, cover: { bg: "#1b1b1f", ink: "#f4f1ea", accent: "#d64b3a", motif: "orbit" } },
  { id: "science", name: "Science", shortName: "Science", category: "basic", specialties: ["Multidisciplinary Science", "Immunology", "Genomics"], publisher: "AAAS", homepage: "https://www.science.org/journal/science", latestUrl: "https://www.science.org/toc/science/0/0", currentIssueUrl: "https://www.science.org/toc/science/current", l: ok, c: pend, cover: { bg: "#8c1d18", ink: "#fff6ef", accent: "#f3c46b", motif: "lattice" } },
  { id: "cell", name: "Cell", shortName: "Cell", category: "basic", specialties: ["Cell Biology", "Molecular Biology", "Genomics"], publisher: "Cell Press", homepage: "https://www.cell.com/cell/home", latestUrl: "https://www.cell.com/cell/inpress", currentIssueUrl: "https://www.cell.com/cell/current", l: pend, c: pend, cover: { bg: "#e6eef2", ink: "#123a5a", accent: "#2d8f84", motif: "cells" } },
  { id: "pnas", name: "Proceedings of the National Academy of Sciences", shortName: "PNAS", category: "basic", specialties: ["Multidisciplinary Science", "Biology", "Medical Sciences"], publisher: "National Academy of Sciences", homepage: "https://www.pnas.org/", latestUrl: "https://www.pnas.org/latest", currentIssueUrl: "https://www.pnas.org/toc/pnas/current", l: pend, c: ok, cover: { bg: "#1e4d6b", ink: "#f5f7f6", accent: "#b9d48a", motif: "grid" } },
  { id: "nat-med", name: "Nature Medicine", shortName: "Nat Med", category: "basic", specialties: ["Translational Research", "Clinical Trials", "Oncology"], publisher: "Springer Nature", homepage: "https://www.nature.com/nm/", latestUrl: "https://www.nature.com/nm/articles", currentIssueUrl: "https://www.nature.com/nm/current-issue", l: ok, c: ok, cover: { bg: "#0d3b4c", ink: "#f2f6f5", accent: "#e8845c", motif: "pulse" } },
  { id: "nat-gen", name: "Nature Genetics", shortName: "Nat Genet", category: "basic", specialties: ["Genomics", "Genetics", "Molecular Biology"], publisher: "Springer Nature", homepage: "https://www.nature.com/ng/", latestUrl: "https://www.nature.com/ng/articles", currentIssueUrl: "https://www.nature.com/ng/current-issue", l: ok, c: ok, cover: { bg: "#3b2a5a", ink: "#f6f2fb", accent: "#8fd1c3", motif: "helix" } },
  { id: "stm", name: "Science Translational Medicine", shortName: "Sci Transl Med", category: "basic", specialties: ["Translational Research", "Immunology", "Oncology"], publisher: "AAAS", homepage: "https://www.science.org/journal/stm", latestUrl: "https://www.science.org/toc/stm/0/0", currentIssueUrl: "https://www.science.org/toc/stm/current", l: pend, c: ok, cover: { bg: "#245b57", ink: "#f4f8f6", accent: "#f2c35b", motif: "helix" } },

  { id: "lancet-gh", name: "The Lancet Global Health", shortName: "Lancet Glob Health", category: "public", specialties: ["Global Health", "Public Health", "Epidemiology"], publisher: "Elsevier", homepage: "https://www.thelancet.com/journals/langlo/home", latestUrl: "https://www.thelancet.com/journals/langlo/onlinefirst", currentIssueUrl: "https://www.thelancet.com/journals/langlo/issue/current", l: pend, c: pend, cover: { bg: "#2e6b4f", ink: "#f5f9f2", accent: "#e9c46a", motif: "orbit" } },
  { id: "ijmr", name: "Indian Journal of Medical Research", shortName: "IJMR", category: "public", specialties: ["Public Health", "Epidemiology", "Infectious Disease"], publisher: "Indian Council of Medical Research", homepage: "https://ijmr.org.in/", latestUrl: "https://ijmr.org.in/tag/ahead-of-print/", currentIssueUrl: "https://ijmr.org.in/current-issue/", l: ok, c: ok, cover: { bg: "#b5542b", ink: "#fff7ee", accent: "#1d4e5f", motif: "waves" } },
  { id: "cochrane", name: "Cochrane Library", shortName: "Cochrane", category: "public", specialties: ["Evidence-Based Medicine", "Systematic Reviews", "Public Health"], publisher: "Cochrane / Wiley", homepage: "https://www.cochranelibrary.com/", latestUrl: "https://www.cochranelibrary.com/cdsr/reviews/topics", currentIssueUrl: "https://www.cochranelibrary.com/cdsr/issues", l: pend, c: pend, cover: { bg: "#e8eef3", ink: "#1f3f66", accent: "#962a4b", motif: "rings" } },
];

export const BASE_JOURNALS: Journal[] = seeds.map(({ l, c, ...s }) => ({
  ...s,
  latestStatus: l ?? "pending",
  currentStatus: c ?? "pending",
  verifiedOn: V,
}));

export const ALL_SPECIALTIES: string[] = Array.from(new Set(BASE_JOURNALS.flatMap((j) => j.specialties))).sort();

export function isHttpsUrl(value: string): boolean {
  try {
    const u = new URL(value.trim());
    return u.protocol === "https:" && u.hostname.includes(".");
  } catch {
    return false;
  }
}

export function matchesQuery(j: Journal, q: string): boolean {
  const s = q.trim().toLowerCase();
  if (!s) return true;
  return [j.name, j.shortName, j.publisher, ...j.specialties].some((t) => t.toLowerCase().includes(s));
}

