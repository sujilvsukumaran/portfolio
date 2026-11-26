/* Portfolio content. Edit here; no markup changes needed. */
window.PORTFOLIO = {
  email: "sujil.v.sukumaran@gmail.com",
  linkedin: "https://www.linkedin.com/in/sujilvs/",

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

  // From LinkedIn (Nov 2026). Most recent first.
  experience: [
    { role: "Engineering Manager", org: "Confidential", dates: "Nov 2025 – Present", place: "Dubai, UAE",
      points: ["Lead and mentor engineering teams, from coaching to career growth", "Drive delivery across teams with Product, Design and QA", "Hire, onboard and run performance reviews", "Stay hands-on in architecture reviews and improve CI/CD, quality and reliability"] },
    { role: "Project Manager & Team Lead", org: "Confidential", dates: "Feb 2024 – Nov 2025", place: "Dubai, UAE",
      points: ["Led the team and owned project delivery"] },
    { role: "Senior Game Programmer", org: "Confidential", dates: "Dec 2023 – Sep 2024", place: "Dubai, UAE",
      points: ["Senior software engineer on Unity3D and Cocos Creator games"] },
    { role: "Senior Game Programmer", org: "AltWorld", dates: "Apr 2022 – Apr 2024", place: "Bengaluru, India",
      points: ["Senior software engineer and Unity3D developer"] },
    { role: "Senior Game Programmer", org: "Kwalee", dates: "Nov 2020 – Apr 2022", place: "Leamington Spa, UK",
      points: ["Turned game ideas into quick playable prototypes", "Solved version-control issues and unblocked other developers"] },
    { role: "Technical Team Lead", org: "Juego Studio", dates: "Aug 2017 – Nov 2020", place: "Bengaluru, India",
      points: ["Managed 4+ projects at once with a team of 10+", "Owned planning, risk, dependencies and delivery quality", "Grew people through training, feedback and motivation"] },
    { role: "Software Engineer → Senior SDE", org: "Juego Studio", dates: "Feb 2015 – Jul 2017", place: "Bengaluru, India",
      points: ["Started as a Unity trainee; grew to sprint owner and code reviewer", "Built Android and iOS games, plugins and proofs of concept"] },
    { role: "B.E. Computer Science", org: "Visvesvaraya Technological University", dates: "2010 – 2014", place: "Karnataka, India",
      points: [] }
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
