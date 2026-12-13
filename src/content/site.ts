/**
 * Everything the portfolio says lives here. To add a project, drop its video
 * and poster in public/work/ and add one entry to PROJECTS.
 */

export type Lang = "en" | "fr";
export type Text = Record<Lang, string>;

export const PROFILE = {
  name: "Mehdi Khochman",
  tiktok: { handle: "@learnwithmehdi5", url: "https://www.tiktok.com/@learnwithmehdi5" },
  github: { handle: "mehdikhochman", url: "https://github.com/mehdikhochman" },
  /** Leave empty to hide the email link. */
  email: "",
};

export type Project = {
  slug: string;
  name: string;
  year: string;
  /** the brand's own colour, shown as a small swatch next to its name */
  accent: string;
  type: Text;
  summary: Text;
  facts: Record<Lang, string[]>;
  /** leave empty to hide */
  stack: string[];
  video: string;
  poster: string;
  tiktok: string;
  /** leave empty to hide */
  github: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "or-ivoire",
    name: "OR IVOIRE",
    year: "2026",
    accent: "#C9A45C",
    type: { en: "Brand website", fr: "Site de marque" },
    summary: {
      en: "A scroll-driven website for OR IVOIRE, a fictive Ivorian chocolate brand. Scrolling plays a 3D film, from the cocoa pod to the finished bar.",
      fr: "Un site piloté par le scroll pour OR IVOIRE, une marque fictive de chocolat ivoirien. Le scroll fait avancer un film 3D, de la cabosse à la tablette.",
    },
    facts: {
      en: [
        "559 frames rendered in Blender, played at 60\u00a0fps",
        "Text synced to the film, frame by frame",
        "Same playback speed, however hard you scroll",
      ],
      fr: [
        "559 images rendues dans Blender, lues à 60\u00a0fps",
        "Les textes calés sur le film, à l’image près",
        "La même vitesse, quelle que soit la force du scroll",
      ],
    },
    stack: ["Next.js", "TypeScript", "GSAP", "Lenis", "Canvas", "Blender"],
    video: "/work/or-ivoire.mp4",
    poster: "/work/or-ivoire.webp",
    tiktok: "https://www.tiktok.com/@learnwithmehdi5/video/7718802333920169236",
    github: "https://github.com/mehdikhochman/cocoa-scrolling-scrub",
  },
  {
    slug: "cerise",
    name: "Cerise",
    year: "2026",
    accent: "#C2334A",
    type: { en: "Online shop", fr: "Boutique en ligne" },
    summary: {
      en: "An online shop for Cerise, a fictive t-shirt brand: two t-shirts on a single rack. Built from scratch, without Shopify.",
      fr: "Une boutique en ligne pour Cerise, une marque fictive de t-shirts : deux t-shirts, un seul portant. Codée de A à Z, sans Shopify.",
    },
    facts: {
      en: ["The collection hangs on a clothes rack", "Front and back views, sizes and a cart"],
      fr: ["La collection présentée sur un portant", "Vue de face et de dos, tailles et panier"],
    },
    stack: [],
    video: "/work/cerise.mp4",
    poster: "/work/cerise.webp",
    tiktok: "https://www.tiktok.com/@learnwithmehdi5/video/7718818607848852756",
    github: "",
  },
];

export const COPY = {
  statement: {
    en: "Websites that tell a brand’s story, and sell it.",
    fr: "Des sites qui racontent une marque, et qui la vendent.",
  },
  intro: {
    en: "I’m Mehdi Khochman, a web developer. I design and build immersive brand websites and online shops, and I share how on TikTok.",
    fr: "Je suis Mehdi Khochman, développeur web. Je conçois et je code des sites de marque immersifs et des boutiques en ligne, et je montre comment sur TikTok.",
  },
  work: { en: "Work", fr: "Projets" },
  contact: { en: "Get in touch", fr: "Me contacter" },
  contactLine: {
    en: "Have a brand that needs a website? Send me a message.",
    fr: "Une marque qui a besoin d’un site ? Envoyez-moi un message.",
  },
  watch: { en: "Watch on TikTok", fr: "Voir sur TikTok" },
  code: { en: "View the code", fr: "Voir le code" },
  soundOn: { en: "Turn sound on", fr: "Activer le son" },
  soundOff: { en: "Turn sound off", fr: "Couper le son" },
  play: { en: "Play the video", fr: "Lire la vidéo" },
  pause: { en: "Pause the video", fr: "Mettre la vidéo en pause" },
  videoOf: { en: "Screen recording of the", fr: "Vidéo du site" },
  builtWith: { en: "Built with", fr: "Réalisé avec" },
  langLabel: { en: "Language", fr: "Langue" },
  skip: { en: "Skip to the work", fr: "Aller aux projets" },
} satisfies Record<string, Text>;
