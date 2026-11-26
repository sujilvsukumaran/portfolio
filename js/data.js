/* Portfolio content. Edit here; no markup changes needed. */
window.PORTFOLIO = {
  email: "hello@svsdock.com", // sample: replace with your real address

  tools: [
    { abbr: "Un", name: "Unity", bg: "#1c1c1c", fg: "#fff" },
    { abbr: "Cc", name: "Cocos Creator", bg: "#55c2ff", fg: "#0b1c3a" },
    { abbr: "C#", name: "C#", bg: "#9b6cf0", fg: "#fff" },
    { abbr: "Ts", name: "TypeScript", bg: "#2f74c0", fg: "#fff" },
    { abbr: "Nx", name: "Next.js", bg: "#fffaf0", fg: "#3a2416" },
    { abbr: "Re", name: "React", bg: "#0b1c3a", fg: "#61dafb" },
    { abbr: "Tw", name: "Tailwind", bg: "#2fa596", fg: "#fff" },
    { abbr: "Fm", name: "Framer Motion", bg: "#ff7aa8", fg: "#3a0d22" },
    { abbr: "Dk", name: "Docker", bg: "#ffd84d", fg: "#3a2416" }
  ],

  // Sample entries: replace with your real history.
  experience: [
    { role: "Game Development Lead", org: "Your studio", dates: "2024 – Present",
      points: ["Lead game developers across Unity and Cocos titles", "Own code review, release planning and reviews", "Run hiring, including take-home tests"] },
    { role: "Game Developer", org: "Previous studio", dates: "2021 – 2024",
      points: ["Gameplay, UI and WebGL builds for mobile and web", "Built an encrypted analytics SDK"] },
    { role: "Freelance Web Developer", org: "Self-employed", dates: "2023 – Present",
      points: ["Next.js sites for studios and local businesses", "Logos and brand marks in SVG"] },
    { role: "B.Tech, Computer Science", org: "Your university", dates: "2017 – 2021",
      points: ["Degree, institution and city to fill in"] }
  ],

  // group: 1 = Games & studio work, 2 = Web & personal builds
  // featured: shown as a parcel on the cover (in this order)
  projects: [
    { title: "DRAY Entertainment", tag: "Studio website", group: 1, featured: 1,
      art: { motif: "bars", color: "#e53935", bg: "#151515" },
      desc: "A calm, cinematic site for an in-house game studio, with a vertical game selector and an accent that shifts per game.",
      points: ["Games come from one config file: assets plus one object per title", "Detail page for every game, plus studio and contact", "Editorial look, no neon or esports styling"],
      stack: ["Next.js", "TypeScript", "Tailwind", "Framer Motion"] },
    { title: "Gravity Vote", tag: "Hyper-casual concept", group: 1, featured: 2,
      art: { motif: "orbit", color: "#ff3df2", bg: "#120a2e" },
      desc: "An original hyper-casual mobile game idea with a neon cyberpunk look, taken from brainstorm to an interactive mockup.",
      points: ["Core loop and art direction defined", "Playable-feel HTML mockup for pitching"],
      stack: ["Game design", "Mockup"] },
    { title: "Analytics SDK", tag: "Cocos Creator tooling", group: 1,
      art: { motif: "bits", color: "#ffd84d", bg: "#2d3a6b" },
      desc: "A TypeScript logging SDK for games with protobuf, gzip and authenticated encryption, hardened for production builds.",
      points: ["Compressed, encrypted event batches", "Fixed a release-only crash from transpiled byte copies"],
      stack: ["TypeScript", "Cocos Creator", "Protobuf"] },
    { title: "Holy Home Builders", tag: "Client website", group: 2, featured: 3,
      art: { motif: "house", color: "#9b6cf0", bg: "#fff3d6" },
      desc: "A production-ready site and logo for an architecture and construction firm in Thrissur, Kerala.",
      points: ["Dynamic service and project pages, validated contact form", "Sitemap, custom 404 and error boundaries, on Vercel", "SVG logo directions, from monogram to house mark"],
      stack: ["Next.js 14", "Zod", "Vercel", "SVG"] },
    { title: "SVSDock", tag: "Self-hosted platform", group: 2,
      art: { motif: "grid", color: "#ffd84d", bg: "#1d2a4a" },
      desc: "My personal app platform at svsdock.com: a home lab hosting my own tools and side projects.",
      points: ["Runs a set of self-built apps on my hardware", "Hosts project subdomains like the wedding invite"],
      stack: ["Docker", "Self-hosting"] },
    { title: "Wedding invite", tag: "Animated keepsake", group: 2,
      art: { motif: "petals", color: "#c9a227", bg: "#fff6ec" },
      desc: "A self-contained animated invitation with envelope reveal, gold frame, falling petals, map and calendar buttons.",
      points: ["Envelope opening and SVG frame animation", "Maps and add-to-calendar buttons", "WhatsApp link preview"],
      stack: ["HTML", "CSS", "SVG"] }
  ]
};
