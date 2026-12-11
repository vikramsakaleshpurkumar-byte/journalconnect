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
  /** Linked public journal imagery, displayed remotely for identification. Not a claim of a reuse licence. */
  coverImage?: string;
  coverSource?: string;
  coverFallbackImage?: string;
  coverLabel?: string;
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

const COVER_REFERENCES: Record<string, Partial<Journal>> = {
  "nejm": {
    "coverImage": "https://library.ucc.edu.gh/sites/default/files/2021-03/The%20New.jpg",
    "coverSource": "https://library.ucc.edu.gh/find-materials/databases",
    "coverFallbackImage": "https://store.nejm.org/media/wysiwyg/ucc-nejm-products-print-wide-72.png",
    "coverLabel": "Journal branding"
  },
  "lancet": {
    "coverImage": "https://pbs.twimg.com/media/F7tbAU2XoAAz8gU.jpg",
    "coverSource": "https://x.com/TheLancet/status/1710060546454638969",
    "coverFallbackImage": "https://ars.els-cdn.com/content/image/X01406736.jpg",
    "coverLabel": "Representative cover"
  },
  "bmj": {
    "coverImage": "https://www.bmj.com/sites/default/files/highwire/bmj/392/8482.cover-source.jpg",
    "coverSource": "https://www.bmj.com/content/385/bmj.q1451",
    "coverFallbackImage": "https://images.squarespace-cdn.com/content/v1/58b6c9bcbebafb6097d51307/1714555555845-GQ877GSKS29PPXX4ABW7/EliotWyatt_BMJ_Cover_Ultra_Processed.png",
    "coverLabel": "Representative cover"
  },
  "jama": {
    "coverImage": "https://pbs.twimg.com/media/HCg8yS1WEAACK74.jpg",
    "coverSource": "https://x.com/JAMA_current",
    "coverFallbackImage": "",
    "coverLabel": "Representative cover"
  },
  "annals": {
    "coverImage": "https://cdn.duotrope.com/covers/6409-2605071532161.png",
    "coverSource": "https://duotrope.com/magazine/annals-of-internal-medicine-6409",
    "coverFallbackImage": "https://is1-ssl.mzstatic.com/image/thumb/Purple122/v4/cb/41/45/cb414500-efbb-ce14-39ae-8ad80348eac9/AppIcon-0-0-1x_U007emarketing-0-0-0-10-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/512x512bb.jpg",
    "coverLabel": "Representative cover"
  },
  "mayo": {
    "coverImage": "https://images.ctfassets.net/o78em1y1w4i4/1DeIQvWShKnULbmNS5ugVe/921691004b2302f38ebfb6775caa5959/Mayo-Clinic-Proceedings-cover.png?fm=webp&q=75&w=572",
    "coverSource": "https://www.elsevier.com/subject/medicine/mayo-clinic-family-of-journals",
    "coverFallbackImage": "https://ars.els-cdn.com/content/image/X00256196.jpg",
    "coverLabel": "Representative cover"
  },
  "nejm-evidence": {
    "coverImage": "https://pbs.twimg.com/media/HELi9VCaUAALZKE.jpg",
    "coverSource": "https://x.com/NEJMEvidence/status/2036439533336846825",
    "coverFallbackImage": "https://store.nejm.org/media/wysiwyg/evidence-products-print-wide-v3_2.png",
    "coverLabel": "Publisher promotional image"
  },
  "pediatrics": {
    "coverImage": "https://www.aap.org/globalassets/catalogs/imagefile/p/e/peds-2yr-print-rev041624-lightbox.png",
    "coverSource": "https://www.aap.org/Pediatrics-1",
    "coverFallbackImage": "",
    "coverLabel": "Publisher cover image"
  },
  "adc": {
    "coverImage": "https://adc.bmj.com/sites/default/files/highwire/archdischild/111/3.cover-source.jpg",
    "coverSource": "https://adc.bmj.com/content/early/2025/12/23/archdischild-2025-329204",
    "coverFallbackImage": "https://cf-images.eu-west-1.prod.boltdns.net/v1/static/2696240571001/ba536459-f1a9-43cd-a56b-7211cdfea69c/78c1595c-f0a9-41df-99cd-ac4858a01bff/1280x720/match/image.jpg",
    "coverLabel": "Representative cover"
  },
  "acta": {
    "coverImage": "https://pbs.twimg.com/profile_images/639754022228877312/mkfwCbC5.jpg",
    "coverSource": "https://x.com/ActaPaediatrica",
    "coverFallbackImage": "",
    "coverLabel": "Journal branding"
  },
  "jama-peds": {
    "coverImage": "https://munkschool.utoronto.ca/sites/default/files/styles/portrait_3_4_600/public/assets/media/images/2026-03/jama-pediatrics-1.png1773109804.jpg.jpg?itok=pjcTBIfQ",
    "coverSource": "https://munkschool.utoronto.ca/research/child-poverty-trends-race-and-ethnicity-us-2022-2025",
    "coverFallbackImage": "https://cdn.jamanetwork.com/images/logos/Pediatrics.png",
    "coverLabel": "Journal branding"
  },
  "jpeds": {
    "coverImage": "https://www.elsmediakits.com/sites/default/files/2022-02/X00223476.png",
    "coverSource": "https://www.elsmediakits.com/specialty-audiences/perinatology-pediatrics-and-child-health/journal-pediatrics/ympd/2026",
    "coverFallbackImage": "https://ars.els-cdn.com/content/image/X00223476.jpg",
    "coverLabel": "Representative cover"
  },
  "lancet-child": {
    "coverImage": "https://ars.els-cdn.com/content/image/X23524642.jpg",
    "coverSource": "https://www.thelancet.com/journals/lanchi/home",
    "coverFallbackImage": "https://pbs.twimg.com/media/GiDFjgpXcAAVM2Z.jpg",
    "coverLabel": "Publisher cover"
  },
  "ped-res": {
    "coverImage": "https://media.springernature.com/w440/springer-static/cover-hires/journal/41390/98/7?q=95",
    "coverSource": "https://www.nature.com/pr/",
    "coverFallbackImage": "https://media.springernature.com/w440/springer-static/cover-hires/journal/41390/89/6",
    "coverLabel": "Representative cover"
  },
  "nature": {
    "coverImage": "https://media.springernature.com/w464/springer-static/cover-hires/journal/41586/651/8104",
    "coverSource": "https://www.nature.com/nature/subscribe",
    "coverFallbackImage": "https://www.natureasia.com/cover-asset/nature/651/8107",
    "coverLabel": "Representative cover"
  },
  "science": {
    "coverImage": "https://www.science.org/cms/asset/43652e90-7420-4341-96fb-aa29f159e841/science.2026.394.issue-6829.largecover.jpg",
    "coverSource": "https://www.science.org/toc/science/394/6829",
    "coverFallbackImage": "https://pbs.twimg.com/media/HDOrDODW4AAqy_U.jpg",
    "coverLabel": "Representative cover"
  },
  "cell": {
    "coverImage": "https://pbs.twimg.com/media/HBiZbXMXIAAsvZ4.jpg",
    "coverSource": "https://x.com/CellCellPress",
    "coverFallbackImage": "https://ars.els-cdn.com/content/image/X00928674.jpg",
    "coverLabel": "Representative cover"
  },
  "pnas": {
    "coverImage": "https://icb.szbl.ac.cn/uploadfiles/2026/05/20260528190547466.jpg?5bCB6Z2iLmpwZw=%3D",
    "coverSource": "https://icb.szbl.ac.cn/ResearchDynamics/list.aspx",
    "coverFallbackImage": "",
    "coverLabel": "Representative cover"
  },
  "nat-med": {
    "coverImage": "https://media.springernature.com/w440/springer-static/cover-hires/journal/41591/32/5?q=95",
    "coverSource": "https://www.nature.com/nm/",
    "coverFallbackImage": "https://media.springernature.com/w464/springer-static/cover-hires/journal/41591/32/3",
    "coverLabel": "Representative cover"
  },
  "nat-gen": {
    "coverImage": "https://media.springernature.com/w440/springer-static/cover-hires/journal/41588/58/4?q=95",
    "coverSource": "https://www.nature.com/ng/",
    "coverFallbackImage": "https://media.springernature.com/w440/springer-static/cover-hires/journal/41588/57/3",
    "coverLabel": "Representative cover"
  },
  "stm": {
    "coverImage": "https://www.science.org/cms/asset/20f93918-6f13-4c41-9cdd-04ce7373db78/stm.2026.18.issue-879.largecover.jpg",
    "coverSource": "https://www.science.org/toc/stm/18/879",
    "coverFallbackImage": "https://pbs.twimg.com/media/HCBn2TCWcAAxEFY.jpg",
    "coverLabel": "Representative cover"
  },
  "lancet-gh": {
    "coverImage": "https://ars.els-cdn.com/content/image/X2214109X.jpg",
    "coverSource": "https://www.thelancet.com/journals/langlo/home",
    "coverFallbackImage": "",
    "coverLabel": "Publisher cover"
  },
  "ijmr": {
    "coverImage": "https://pbs.twimg.com/media/G5aCxq0bsAAUUga.jpg",
    "coverSource": "https://x.com/ICMRDELHI/status/1987920174020956539",
    "coverFallbackImage": "",
    "coverLabel": "Publisher promotional image"
  },
  "cochrane": {
    "coverImage": "https://czechrepublic.cochrane.org/sites/czechrepublic.cochrane.org/files/uploads/images/image/cochrane-library_0.png",
    "coverSource": "https://czechrepublic.cochrane.org/news/cochrane-library-key-resource-evidence-based-medicine",
    "coverFallbackImage": "",
    "coverLabel": "Official resource branding"
  }
};

export const BASE_JOURNALS: Journal[] = seeds.map(({ l, c, ...s }) => ({
  ...s,
  ...COVER_REFERENCES[s.id],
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

