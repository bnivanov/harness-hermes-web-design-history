export const ARCHIVE = {
  title: "The Field of the Screen",
  kicker: "A spatial archive of web & digital design",
  years: "1950 — 2026",
  blurb:
    "Digital design did not begin with the browser. It began when information had to be arranged for a glowing rectangle — first the workstation, then the desktop, then the network, then the pocket, then the agent. This archive walks the major movements of that field, twice: once as history, once as a working brief.",
};

export const MOVEMENTS = [
  {
    id: "swiss",
    index: 1,
    yearStart: 1950,
    yearEnd: 1972,
    era: "Precursor",
    title: "International Typographic Style",
    short: "Swiss",
    subtitle: "The grid that the screen inherited.",
    accent: "#c81e1e",
    ink: "#111111",
    paper: "#f4f1ea",
    thesis:
      "Before pixels, a generation of Swiss and Dutch designers turned graphic communication into a system: modular grids, grotesque type, photography as fact, and the idea that form should report rather than decorate.",
    story:
      "Josef Müller-Brockmann, Armin Hofmann, Emil Ruder and later Wim Crouwel argued that visual order was a civic duty. The 1950s–60s poster, timetable and corporate identity were laboratories for a language of columns, mathematical spacing and a handful of sans-serifs (Akzidenz-Grotesk, then Helvetica and Univers). Objectivity was the aesthetic. When the first GUIs and early web layouts needed a grammar that could survive low resolution, they reached for this one: flush-left type, hierarchical scale, and a grid that could be rebuilt in tables, then CSS, then design tokens.",
    aftermath:
      "Every later ‘clean’ interface — from Apple’s early HIG to Material, from Swiss-style agencies of the 2010s to today’s tokenized type ramps — is a grandchild of this movement. It also left a trap: neutrality as style, used long after the content stopped being neutral.",
    examples: [
      { name: "Müller-Brockmann concert posters", year: "1950s", note: "Modular grid as public language" },
      { name: "Crouwel / Total Design identities", year: "1963+", note: "Systems thinking before software" },
      { name: "Josef Müller-Brockmann, Grid Systems", year: "1981", note: "The textbook the web later quoted" },
    ],
    agent: {
      aliases: ["Swiss Style", "International Typographic Style", "Neue Grafik"],
      intent: "Communicate with objective hierarchy. The layout is a reporting instrument.",
      tokens: {
        bg: "#f4f1ea",
        ink: "#111111",
        accent: "#c81e1e",
        mute: "#5c5c5c",
        rule: "#111111",
      },
      type: {
        display: "Neue Haas Grotesk / Helvetica Now / Inter Tight, 700, tracking -0.04em",
        body: "Helvetica / Arial, 400, 16–18px, measure 60–72ch, flush left ragged right",
        meta: "uppercase grotesk, 11px, tracking 0.18em",
      },
      layout:
        "Strict modular grid (12 or 16). Flush-left rag-right. Photography full-bleed or in a precise rectangle. Rules are structural, not decorative. Asymmetric but mathematically placed.",
      motion: "Almost none. If motion exists it is a hard cut or a linear 200ms fade. No bounce.",
      stack: "Print logic translated to CSS Grid. No ornament libraries. High contrast, 1–2 type families max.",
      prompt:
        "Design a poster-like web section in International Typographic Style: off-white ground, near-black grotesk type, one red accent square, a visible modular grid, flush-left headlines, documentary photography, no rounded corners, no gradients, no icons.",
      css: `:root{--bg:#f4f1ea;--ink:#111;--red:#c81e1e}
body{background:var(--bg);color:var(--ink);font-family:Helvetica,Arial,sans-serif}
h1{font-size:clamp(48px,8vw,120px);letter-spacing:-.04em;line-height:.9;font-weight:700;text-transform:uppercase}
.grid{display:grid;grid-template-columns:repeat(12,1fr);gap:16px}
.rule{border-top:2px solid var(--ink)}
.mark{width:48px;height:48px;background:var(--red)}`,
      dont: [
        "Do not add drop shadows, glass, or gradients",
        "Do not center everything",
        "Do not mix serif display with playful scripts",
        "Do not use more than one accent color",
      ],
      constraints: "WCAG contrast on body text. Grid gutters consistent. Type sizes from a ratio (1.25 or 1.333).",
    },
  },
  {
    id: "parc-gui",
    index: 2,
    yearStart: 1973,
    yearEnd: 1984,
    era: "Interface birth",
    title: "The Graphical User Interface",
    short: "PARC / Mac",
    subtitle: "Windows, icons, menus, pointer — the desktop becomes a place.",
    accent: "#3d7a3d",
    ink: "#101010",
    paper: "#d4d0c8",
    thesis:
      "Xerox PARC, then Apple, made computing spatial. Files became objects. Commands became menus. The screen stopped being a teletype and became a desk you could point at.",
    story:
      "The Alto (1973) and Star (1981) invented the vocabulary: overlapping windows, icons, the desktop metaphor, the mouse. Apple’s Lisa (1983) and Macintosh (1984) translated research into a consumer object and published a Human Interface Guidelines culture — consistency, perceived stability, user control, forgiveness. Bitmap fonts (Chicago, Geneva, Monaco) and 1-bit patterns were not a limitation so much as a material. Susan Kare’s icons proved that 32×32 pixels could carry wit. Digital design, as a job, starts here: someone had to decide how a machine should look and behave when a person is in the room.",
    aftermath:
      "Every later OS, from Windows 95 to iOS to the browser chrome, is a dialect of WIMP. The metaphor would later be rejected (flat, spatial, conversational), but the idea that software has a designed surface never left.",
    examples: [
      { name: "Xerox Alto / Star", year: "1973–81", note: "Desktop metaphor, mouse, windows" },
      { name: "Apple Macintosh + Kare icons", year: "1984", note: "Personality at 1-bit" },
      { name: "Apple Human Interface Guidelines", year: "1987", note: "Interface as a published discipline" },
    ],
    agent: {
      aliases: ["WIMP", "desktop metaphor", "1-bit GUI", "HIG"],
      intent: "Make the machine a stable place. Objects persist. Actions are reversible. Chrome is consistent.",
      tokens: {
        bg: "#d4d0c8",
        ink: "#101010",
        accent: "#3d7a3d",
        window: "#ffffff",
        chrome: "#bdb8ae",
      },
      type: {
        display: "Chicago / Krungthep / pixel grotesk, 12–24px, no anti-alias",
        body: "Geneva / Chicago, 12px, tight leading",
        meta: "Monaco / pixel mono, 9–11px",
      },
      layout:
        "Overlapping rectangles. Title bar + close box. Menu bar locked to the top of the world, not the window. Icons on a spatial desktop. 1-bit patterns (50% gray dither) for depth.",
      motion: "Instant or very short wipes. Windows appear whole. No interpolation. Selection inverts pixels.",
      stack: "Pixel grid snapped. 1-bit or 8-color. Hit targets large. Modal dialogs rare and explicit.",
      prompt:
        "Design a 1984-style GUI panel: warm gray desktop pattern, white overlapping windows with 1px black borders, a top menu bar, chunky pixel icons, Chicago-like system type, invert-on-select, no anti-aliasing, no color gradients.",
      css: `body{background:#c9c4ba;image-rendering:pixelated;font-family:Chicago,Krungthep,monospace;font-size:12px}
.window{background:#fff;border:1px solid #000;box-shadow:2px 2px 0 #000}
.titlebar{background:#000;color:#fff;padding:2px 6px;font-weight:700}
.icon{width:32px;height:32px;image-rendering:pixelated}`,
      dont: [
        "Do not anti-alias type or icons",
        "Do not use drop shadows softer than a 2px offset",
        "Do not float chrome without a title bar",
        "Do not hide destructive actions",
      ],
      constraints: "Snap to a pixel grid. 32px icon cells. Keyboard equivalents for every menu item.",
    },
  },
  {
    id: "desktop-publishing",
    index: 3,
    yearStart: 1985,
    yearEnd: 1993,
    era: "Print → screen",
    title: "Desktop Publishing",
    short: "DTP",
    subtitle: "The Mac, the LaserWriter, and type as a personal medium.",
    accent: "#2a2a8a",
    ink: "#1a1520",
    paper: "#f3ead6",
    thesis:
      "PageMaker, PostScript and the LaserWriter collapsed the print shop onto a desk. Designers could set type, paste images and output pages without a composing room. Emigre, Ray Gun and a generation of digital foundries treated the computer as a new press.",
    story:
      "1985 is the hinge: Aldus PageMaker, Adobe PostScript, Apple LaserWriter. QuarkXPress followed. The tools were crude and the first output was often ugly, but control had moved. Emigre magazine and Zuzana Licko’s bitmap-then-PostScript faces (Oakland, Matrix, later Mrs Eaves) argued that digital type should not impersonate metal. David Carson’s Ray Gun (1992) shattered the Swiss inheritance on purpose. Neville Brody, April Greiman and California New Wave brought video, layering and collision to the page. Digital design became a cultural practice, not only an interface problem.",
    aftermath:
      "The DTP generation trained the people who would later art-direct the early web. It also established the still-unresolved tension between system (Quark, later InDesign, later Figma) and expression (Carson, Brody, today’s anti-design).",
    examples: [
      { name: "PageMaker + LaserWriter", year: "1985", note: "The desktop print shop" },
      { name: "Emigre magazine / Licko faces", year: "1984–2005", note: "Digital type as original, not replica" },
      { name: "Ray Gun (Carson)", year: "1992", note: "Legibility as a choice, not a law" },
    ],
    agent: {
      aliases: ["DTP", "Emigre", "California New Wave", "grunge typography"],
      intent: "Treat the page as a press you own. Type can be a picture. Hierarchy can be felt, not numbered.",
      tokens: {
        bg: "#f3ead6",
        ink: "#1a1520",
        accent: "#2a2a8a",
        spot: "#c45c26",
        rule: "#1a1520",
      },
      type: {
        display: "A mixed stack — a text face (Mrs Eaves / Source Serif) colliding with a digital grotesque",
        body: "10–11pt serif, generous leading, or intentionally broken wrapping",
        meta: "small caps, old-style figures, hairline rules",
      },
      layout:
        "Magazine paste-up: columns that start and stop, overlapping photos, baseline-shift accidents that look intended. Or the opposite — meticulous PostScript precision. Pick one pole; do not average them.",
      motion: "None on the page. If screened, Ken-Burns on stills, hard editorial cuts.",
      stack: "Print metrics (picas, baseline grid). CMYK thinking even on RGB. High-res type, low-fi bitmap ornaments.",
      prompt:
        "Design an early-90s digital magazine spread: warm uncoated paper color, colliding serif and experimental grotesque, a cobalt rule, overprinted photography, uneven columns, no UI chrome, no cards, no icons.",
      css: `body{background:#f3ead6;color:#1a1520;font-family:"Source Serif 4",Georgia,serif}
h1{font-family:Impact,"Arial Black",sans-serif;font-size:92px;line-height:.8;letter-spacing:-.03em;mix-blend-mode:multiply}
.col{column-count:3;column-gap:22px;font-size:14px;line-height:1.45}
.overprint{color:#2a2a8a;mix-blend-mode:multiply}`,
      dont: [
        "Do not make a Bootstrap card grid",
        "Do not use Inter",
        "Do not ‘clean up’ the collisions if you chose the expressive pole",
        "Do not fake letterpress texture as the whole idea",
      ],
      constraints: "Print-like measure. Real type hierarchy. If you break the grid, break it on purpose and repeat the break.",
    },
  },
  {
    id: "mosaic-web",
    index: 4,
    yearStart: 1993,
    yearEnd: 1996,
    era: "Network",
    title: "Mosaic and the First Web",
    short: "Mosaic",
    subtitle: "Documents become places you can visit.",
    accent: "#0000ee",
    ink: "#000000",
    paper: "#c0c0c0",
    thesis:
      "NCSA Mosaic (1993) and Netscape made the web a public visual medium. Pages were documents: default gray, blue underlined links, inline GIF, the image map, the table as layout.",
    story:
      "Berners-Lee’s WorldWideWeb (1990) was a hypertext system. Mosaic made it popular by rendering images in-line. Suddenly a lab page, a university directory and a fan shrine could look like something. Design tools were HTML tags and patience. The vocabulary was brutal and honest: <center>, <font>, tiled backgrounds, the 468×60 banner, visitor counters, the Netscape homepage, HotWired (1994) as the first serious web magazine. Tables — intended for data — became the grid. Designers who arrived from print discovered they no longer controlled the page: the user’s window, font settings and modem did.",
    aftermath:
      "The first web taught a lasting lesson: you design a suggestion, not a surface. Responsive design, user-agent styles, and even today’s container queries are later names for that humility.",
    examples: [
      { name: "NCSA Mosaic", year: "1993", note: "Inline images, the popular web" },
      { name: "HotWired", year: "1994", note: "Editorial design arrives online" },
      { name: "Netscape Navigator defaults", year: "1994–96", note: "Gray, blue, purple — the first palette" },
    ],
    agent: {
      aliases: ["Mosaic era", "early HTML", "document web", "table layout"],
      intent: "A page is a document with links. Hierarchy is heading tags. The browser is a partner, not a canvas you own.",
      tokens: {
        bg: "#c0c0c0",
        ink: "#000000",
        accent: "#0000ee",
        visited: "#551a8b",
        link: "#0000ee",
      },
      type: {
        display: "Times / Times New Roman, browser default, or <font size=7>",
        body: "Times 16px equivalent, underline on links, visited purple",
        meta: "system sans if any; otherwise same Times",
      },
      layout:
        "Single flowing document. Tables for any two-column ambition. Full-width tiled background. Spacer GIFs as padding. Image maps for navigation. Centered masthead.",
      motion: "Animated GIF only. 2–6 frames. No CSS transitions exist yet.",
      stack: "HTML 2/3.2, GIF87a/89a, optional early JPEG. 216 web-safe colors. 640×480 assumption.",
      prompt:
        "Design a 1995 Mosaic-era homepage: default gray background, Times type, blue underlined links, a tiled subtle background, a table-based masthead, a 468×60 banner slot, a visitor counter, no CSS rounded corners, no flexbox.",
      css: `body{background:#c0c0c0 url(tile.gif);color:#000;font-family:Times,"Times New Roman",serif}
a{color:#00e}a:visited{color:#551a8b}
table{border-collapse:collapse}
td{vertical-align:top;padding:8px}
img{border:0}`,
      dont: [
        "Do not use web fonts",
        "Do not use border-radius or box-shadow",
        "Do not fake this with a nostalgic CSS framework skin on a modern card layout",
        "Do not remove underlines from links",
      ],
      constraints: "Works at 640×480. Images under ~30KB each. Meaningful heading outline. Links look like links.",
    },
  },
  {
    id: "web1-maximalism",
    index: 5,
    yearStart: 1996,
    yearEnd: 2001,
    era: "Web 1.0",
    title: "Web 1.0 Maximalism",
    short: "GeoCities",
    subtitle: "Everyone got a homepage. Almost no one got a grid.",
    accent: "#ff00aa",
    ink: "#ffff00",
    paper: "#000033",
    thesis:
      "GeoCities, Angelfire, Tripod and the personal homepage turned the web into a folk medium: tiled stars, marquees, MIDI, construction GIFs, guestbooks, and a sincere belief that more was more.",
    story:
      "The late 90s split. Corporate sites (Amazon, Yahoo, Excite) piled portals, above-the-fold density and web-safe color into something that looked like a newspaper exploded. Personal sites treated the page as a bedroom wall. Y2K aesthetics — chrome type, lens flares, star fields, techno grids — leaked from CD-ROM and TV idents into HTML. Splash pages asked you to pick a version. Mystery-meat navigation hid the click. It was often unusable and frequently beloved. The aesthetic is now cited as ‘Y2K’ and ‘web ugly,’ but at the time it was simply what the tools allowed and what the culture wanted: presence, not polish.",
    aftermath:
      "Usability (Nielsen) and the coming Web 2.0 backlash defined themselves against this era. The revival of the 2020s treats it as a vernacular worth stealing — carefully, or not carefully at all.",
    examples: [
      { name: "GeoCities neighborhoods", year: "1995–99", note: "Folk web at planetary scale" },
      { name: "Yahoo / Excite portals", year: "1996–99", note: "Density as a business model" },
      { name: "Space Jam (1996)", year: "1996", note: "The splash page as pop monument" },
    ],
    agent: {
      aliases: ["GeoCities", "Y2K web", "portal era", "web-safe maximalism"],
      intent: "Presence over polish. The page should feel handmade, loud, and personally owned.",
      tokens: {
        bg: "#000033",
        ink: "#ffff66",
        accent: "#ff00aa",
        chrome: "#c0c0c0",
        link: "#00ffff",
      },
      type: {
        display: "Impact, Comic Sans, or chrome bitmap wordmarks",
        body: "Verdana / Arial, 12px, sometimes neon on navy",
        meta: "marquee, blink (sparingly if at all), pixel fonts",
      },
      layout:
        "Centered tables, uneven framesets, left-rail link farms, tiled star or fire backgrounds, many competing entry points. A splash before the site. Counters and webrings as social proof.",
      motion: "Animated GIFs, marquees, optional MIDI. No easing curves. Loop forever.",
      stack: "HTML tables + frames. GIF/JPEG. Web-safe palette. Optional early Flash intro.",
      prompt:
        "Design a late-90s personal homepage: navy starfield, hot-pink and acid-yellow type, a chrome wordmark, tiled background, guestbook link, under-construction GIF, table layout, cyan links, no modern cards, no Inter, no tasteful spacing.",
      css: `body{background:#000033;color:#ff6;font-family:Verdana,Arial,sans-serif;text-align:center}
h1{font-family:Impact,sans-serif;color:#f0a;text-shadow:2px 2px 0 #0ff}
a{color:#0ff}
.counter{font-family:"Courier New",monospace;background:#000;color:#0f0;padding:4px 8px}`,
      dont: [
        "Do not make it tasteful",
        "Do not use a 12-column Bootstrap grid",
        "Do not add glassmorphism",
        "Do not use Lorem as if this were a template — write like a person who lives here",
      ],
      constraints: "If you revive this, keep one sincere handmade artifact (a GIF, a guestbook, a webring). Contrast must still allow reading the main text.",
    },
  },
  {
    id: "flash-cinema",
    index: 6,
    yearStart: 1997,
    yearEnd: 2010,
    era: "Motion",
    title: "Flash Cinema",
    short: "Flash",
    subtitle: "The web learns timing, sound, and the splash as a film.",
    accent: "#e23b2e",
    ink: "#f2f0ea",
    paper: "#0a0a0a",
    thesis:
      "Macromedia Flash turned sites into timed experiences. Designers who came from motion graphics and games treated the browser as a stage: preloaders, vector chrome, sound design, and navigation as choreography.",
    story:
      "From 2advanced and Praystation to agency flagships and record-label microsites, Flash was where digital design looked expensive. ActionScript made interaction a craft. Yugo Nakamura, Joshua Davis, Amit Pitaru, and later the first generation of ‘creative developers’ proved the screen could have a director. The cost was real: accessibility, URLs, search, the back button, the iPhone’s later refusal to run it. But the sensibility survived in WebGL, after effects-driven landing pages, and every site that still opens with a timed intro.",
    aftermath:
      "Steve Jobs’ 2010 Thoughts on Flash is the official ending. The unofficial ending is that the people who loved Flash rebuilt its ambitions in JavaScript, Canvas and Three.js.",
    examples: [
      { name: "Praystation (Joshua Davis)", year: "1999–2002", note: "Generative motion as a site" },
      { name: "2advanced", year: "1999+", note: "Futurist chrome, the agency as film studio" },
      { name: "Once Upon a Forest / Nakamura", year: "2000s", note: "Japanese motion elegance on the web" },
    ],
    agent: {
      aliases: ["Flash era", "motion web", "preloader culture", "creative Flash"],
      intent: "Direct time. The visit is a sequence. Sound, vector line and chrome metal do narrative work.",
      tokens: {
        bg: "#0a0a0a",
        ink: "#f2f0ea",
        accent: "#e23b2e",
        metal: "#9aa0a6",
        line: "#3a3a3a",
      },
      type: {
        display: "Compressed geometric sans or custom vector wordmark, tracking tight",
        body: "Small grotesk, 12–13px, low contrast gray on black",
        meta: "micro labels, tabular, often all-caps",
      },
      layout:
        "Stage, not document. Fixed or full-bleed stage. UI as HUD. Navigation revealed, not listed. A preloader is part of the brand. Content arrives in scenes.",
      motion:
        "Directed: 300–900ms eased moves, stagger, timeline. Intro is mandatory unless skipped. Cursor sometimes customized. Never default CSS ease.",
      stack: "Historically Flash/AS2–AS3. Today: GSAP + Canvas/WebGL + audio. Deep-link each scene anyway.",
      prompt:
        "Design a Flash-era creative-agency stage: void black, hairline chrome UI, a timed preloader with a custom numeral, one red vector accent, HUD navigation, sound-optional, no document scroll, no cards, no stock icons.",
      css: `body{background:#0a0a0a;color:#f2f0ea;font-family:Arial,Helvetica,sans-serif;overflow:hidden}
.hud{position:fixed;inset:24px;border:1px solid #3a3a3a;pointer-events:none}
.pre{font-variant-numeric:tabular-nums;letter-spacing:.3em;font-size:11px;color:#9aa0a6}
.accent{color:#e23b2e}`,
      dont: [
        "Do not trap the user without a skip",
        "Do not ignore URLs — give every scene an address",
        "Do not autoplay sound",
        "Do not use stock ease-in-out on everything",
      ],
      constraints: "Skip intro. Respect prefers-reduced-motion (hard cut to first scene). Provide HTML fallback content.",
    },
  },
  {
    id: "web2-gloss",
    index: 7,
    yearStart: 2004,
    yearEnd: 2009,
    era: "Web 2.0",
    title: "Web 2.0 Gloss",
    short: "Gloss",
    subtitle: "Reflections, badges, aqua, and the friendly application.",
    accent: "#3b83f6",
    ink: "#1f2933",
    paper: "#e8eef7",
    thesis:
      "After the crash, the web wanted to look like software you could trust. Gradients, inner glow, pill buttons, RSS badges and ‘beta’ marks announced that a site was a product, not a brochure.",
    story:
      "The phrase Web 2.0 (O’Reilly, 2004) named a business shift — participation, APIs, the perpetual beta — and accidentally named an aesthetic. Flickr, early Twitter, Digg, Basecamp and thousands of clones shared a kit: shiny primary buttons, cartoon mascots, reflections under logos, rounded rectangles, Helvetica/Arial/Lucida, sky-blue to white gradients. Apple’s Aqua (from OS X) leaked into CSS via sliding doors and PNG. It was optimistic, slightly childish, and commercially effective. It also became a punchline fast, which is how you know it was a real style.",
    aftermath:
      "Skeuomorphic iPhone UI and then the flat revolt both define themselves in relation to this gloss. The product-as-site idea never left.",
    examples: [
      { name: "Flickr", year: "2004", note: "Pink/blue, playful product chrome" },
      { name: "Basecamp / 37signals", year: "2004–08", note: "App UI as marketing" },
      { name: "Apple.com Aqua period", year: "2003–07", note: "Reflections, product hero, gel buttons" },
    ],
    agent: {
      aliases: ["Web 2.0", "aqua", "gel buttons", "beta badge"],
      intent: "Look like a friendly living product. Gloss signals interactivity. Badges signal currency.",
      tokens: {
        bg: "#e8eef7",
        ink: "#1f2933",
        accent: "#3b83f6",
        pink: "#ff0084",
        button: "#3cc15a",
      },
      type: {
        display: "Helvetica Neue / Lucida Grande / Arial, 24–36px, medium",
        body: "Lucida Grande / Verdana, 13px, 1.5",
        meta: "small bold colored labels, often with a badge",
      },
      layout:
        "Fixed ~960px centered. Big friendly header, rounded search, three-column marketing below a product screenshot. Badges (CSS, XML, mashup) in the footer. Soft drop shadows.",
      motion: "jQuery fade and slide. Yellow fade on update (the 37signals signature). Gentle, never cinematic.",
      stack: "CSS2.1, PNG24, jQuery, sliding-doors buttons, optional rounded corners via images.",
      prompt:
        "Design a 2006 Web 2.0 product homepage: soft blue-white gradient, a glossy green pill button with inner highlight, a pink badge that says BETA, Lucida/Helvetica, a reflected logo, 960px centered, no flat Material cards, no dark mode.",
      css: `body{background:linear-gradient(#c5d8f0,#e8eef7);font-family:"Lucida Grande",Verdana,sans-serif;color:#1f2933}
.btn{background:linear-gradient(#7ee08f,#2fa84a);border:1px solid #238338;border-radius:16px;color:#fff;padding:8px 22px;box-shadow:inset 0 1px 0 rgba(255,255,255,.6)}
.badge{background:#ff0084;color:#fff;border-radius:3px;font-size:10px;padding:2px 6px}`,
      dont: [
        "Do not use flat fills only — the highlight is the style",
        "Do not use a dark cinematic hero",
        "Do not use Inter or Geist",
        "Do not skip the inner-top white highlight on buttons",
      ],
      constraints: "960px canvas. Buttons look pressable. Contrast on gradient buttons must still pass.",
    },
  },
  {
    id: "mobile-skeuo",
    index: 8,
    yearStart: 2007,
    yearEnd: 2012,
    era: "Pocket",
    title: "Mobile Skeuomorphism",
    short: "iPhone",
    subtitle: "Leather, felt, glass — teaching a new object with old materials.",
    accent: "#c5a46e",
    ink: "#1a120c",
    paper: "#e6d5b8",
    thesis:
      "The iPhone (2007) and App Store (2008) made the pocket the primary canvas. Early iOS used leather stitches, green felt, legal pads and glass to tell first-time touch users what a thing was.",
    story:
      "Skeuomorphism was not nostalgia; it was onboarding. Find My iPhone was a metal radar. iBooks was a wooden shelf. Voice Memos was a vintage deck. Games and luxury brands doubled down. Android’s early Holo would later reject this, but for five years the job of a digital designer included rendering materials: linen, leather, brushed steel, the infamous green felt of Game Center. Human Interface Guidelines from Apple in this period are a catalog of lighting, texture and physical metaphor. The 1:1 pixel craft (then @2x in 2010) professionalized mobile visual design as a discipline with specialists.",
    aftermath:
      "iOS 7 (2013) is the public execution. The skill of lighting and material did not die; it migrated to games, brand apps, and later spatial computing.",
    examples: [
      { name: "iPhone OS / early iOS apps", year: "2007–12", note: "Notes, Calendar, iBooks, Voice Memos" },
      { name: "Game Center felt", year: "2010", note: "The texture everyone remembers" },
      { name: "Find My iPhone / Compass", year: "2010", note: "Instrument as interface" },
    ],
    agent: {
      aliases: ["skeuomorphism", "early iOS", "linen and leather", "realistic UI"],
      intent: "Explain a new gesture language with familiar materials. Lighting tells you what you can press.",
      tokens: {
        bg: "#e6d5b8",
        ink: "#1a120c",
        accent: "#c5a46e",
        felt: "#1f6b3a",
        stitch: "#8a6a3b",
      },
      type: {
        display: "Helvetica Neue Bold, tight, often embossed or inset",
        body: "Helvetica Neue, 14–17px, high readability",
        meta: "small all-caps labels engraved into metal or leather",
      },
      layout:
        "Device chrome first (status bar, tab bar, nav bar). Content is a material slab. Textures tile. Inset vs raised communicates tappability. One primary column, thumb-reach matters.",
      motion: "iOS push/pop, modal present, physics on scroll (bounce). 300ms. Materials do not smear; they slide as slabs.",
      stack: "Raster assets @1x/@2x, Core Animation thinking, no hairlines below 1px at @1x.",
      prompt:
        "Design an early-iOS utility screen: linen or leather texture background, inset grouped table, Helvetica Neue, a stitched leather header, glossy top-lit toolbar, realistic slider, no flat icons, no neon, no cards with 24px radius.",
      css: `.screen{background:#c4b49a;font-family:"Helvetica Neue",Helvetica,sans-serif}
.bar{background:linear-gradient(#6b6b70,#2c2c30);color:#fff;text-shadow:0 -1px 0 #000}
.group{background:#fff;border-radius:10px;box-shadow:0 1px 1px rgba(0,0,0,.25),inset 0 1px 0 #fff}
.inset{color:#4a4036;text-shadow:0 1px 0 rgba(255,255,255,.5)}`,
      dont: [
        "Do not mix flat SF Symbols with leather",
        "Do not use a dark void background",
        "Do not skip lighting — every raised surface needs a top highlight",
        "Do not use huge corner radii",
      ],
      constraints: "44px minimum hit targets. Status bar accounted for. Textures must not fight body text contrast.",
    },
  },
  {
    id: "responsive",
    index: 9,
    yearStart: 2010,
    yearEnd: 2014,
    era: "Fluid",
    title: "Responsive Web",
    short: "RWD",
    subtitle: "One design, many viewports — the grid learns to flex.",
    accent: "#0b6e4f",
    ink: "#14201b",
    paper: "#f3f6f2",
    thesis:
      "Ethan Marcotte’s 2010 article named the job: fluid grids, flexible images, media queries. The page was no longer a 960-pixel poster. It was a system that reflows.",
    story:
      "Mobile Safari had already forced the question. Designers answered first with separate m-dot sites, then with a single source that could adapt. The Boston Globe (2011) was the public proof. Bootstrap (2011) industrialized a 12-column responsive grid and accidentally standardized half the internet’s breakpoints. This is less a visual style than a structural one — but it changed how composition worked: you designed in ranges, not artboards of one width. Content priority, not decoration, became the scarce skill.",
    aftermath:
      "Every serious site is still responsive. Container queries and fluid type (2019–2023) are refinements of the same idea. The leftover sin is the Bootstrap look: identical three-column icon rows.",
    examples: [
      { name: "Ethan Marcotte, Responsive Web Design", year: "2010", note: "The name and the method" },
      { name: "The Boston Globe RWD rebuild", year: "2011", note: "Editorial proof at scale" },
      { name: "Bootstrap 1–2", year: "2011–13", note: "The grid becomes a default" },
    ],
    agent: {
      aliases: ["RWD", "fluid grid", "mobile first", "media queries"],
      intent: "Compose for a range. Priority of content survives every width. Images flex. Type flexes.",
      tokens: {
        bg: "#f3f6f2",
        ink: "#14201b",
        accent: "#0b6e4f",
        line: "#c5d1c8",
        warn: "#b45309",
      },
      type: {
        display: "fluid clamp() serif or grotesque, 2.2rem–4.5rem",
        body: "system or honest text face, 1.05–1.25rem, measure 60–75ch",
        meta: "tabular nums for breakpoints and labels",
      },
      layout:
        "Mobile-first single column, then 8/4 or 6/6, then 12. Breakpoints from content, not devices. Images max-width:100%. No hidden desktop-only traps of meaning.",
      motion: "Reflow should not animate wildly. Small fades on nav. Prefer instant reflow.",
      stack: "CSS media queries, later clamp() and container queries. Flexible media. No fixed px page width.",
      prompt:
        "Design a 2011-style responsive editorial front: mobile-first column, fluid images, a 12-column grid that collapses honestly, system or Georgia type, visible breakpoints as a design feature, no fixed 1440 artboard thinking, no card-equalizer of three features.",
      css: `:root{--ink:#14201b;--bg:#f3f6f2}
body{background:var(--bg);color:var(--ink);font-size:clamp(16px,1.2vw,20px);line-height:1.55}
.wrap{width:min(1120px,92vw);margin:0 auto}
img{max-width:100%;height:auto}
.grid{display:grid;grid-template-columns:1fr;gap:1.25rem}
@media(min-width:720px){.grid{grid-template-columns:2fr 1fr}}`,
      dont: [
        "Do not design desktop-first and hide pieces on small screens",
        "Do not use only three equal feature cards as the layout",
        "Do not set type in px only",
        "Do not assume 320 / 768 / 1024 are your content’s breakpoints",
      ],
      constraints: "Readable at 320 and 1440. No horizontal scroll. Tap targets 44px. Images never overflow.",
    },
  },
  {
    id: "flat-metro",
    index: 10,
    yearStart: 2010,
    yearEnd: 2014,
    era: "Reduction",
    title: "Flat, Metro, iOS 7",
    short: "Flat",
    subtitle: "Texture is removed. Type and color have to do all the work.",
    accent: "#00a4ef",
    ink: "#ffffff",
    paper: "#111111",
    thesis:
      "Microsoft’s Metro/Modern (Zune, Windows Phone 7, Windows 8) and Apple’s iOS 7 discarded material metaphor. Interfaces became typography, tiles, and a thin line.",
    story:
      "Metro treated type as the interface: large, live tiles, content over chrome, a Swiss inheritance filtered through transit signage. iOS 7 (2013), led visually by Jony Ive, bleached leather and linen into blur, thin Helvetica Neue Ultra Light, and saturated pastels. Google’s pre-Material period flirted with the same reduction. The fight was religious. Critics called iOS 7 unfinished; advocates called skeuomorphism dishonest. What won was production speed: flat assets scale, theme, and ship faster. What was lost was wayfinding that materials used to provide — a problem later ‘solved’ by elevation systems.",
    aftermath:
      "Almost every consumer UI from 2014–2018 is flat-by-default. Material, Fluent and later visionOS are attempts to put depth back without putting leather back.",
    examples: [
      { name: "Windows Phone 7 / Metro", year: "2010", note: "Live tiles, type as UI" },
      { name: "iOS 7", year: "2013", note: "The public flattening" },
      { name: "Windows 8 Start", year: "2012", note: "Tiles as a desktop ideology" },
    ],
    agent: {
      aliases: ["flat design", "Metro", "Modern UI", "iOS 7"],
      intent: "Remove material fiction. Hierarchy comes from type scale, weight, and saturated color blocks.",
      tokens: {
        bg: "#111111",
        ink: "#ffffff",
        accent: "#00a4ef",
        tile2: "#7fba00",
        tile3: "#f25022",
      },
      type: {
        display: "Segoe UI Light / Helvetica Neue Ultra Light / thin grotesk, 40–80px",
        body: "regular grotesk 15–17px, lots of air",
        meta: "uppercase or small light labels",
      },
      layout:
        "Tiles or full-bleed color fields. Edge-to-edge photography. Hairline separators instead of boxes. Huge margins. Iconography is line, 1–1.5px, not filled illustration.",
      motion: "Fast fades, parallax on iOS 7, tile flips on Metro. Thin, quick, slightly cold.",
      stack: "Vector icons, CSS flat fills, blur only as a system material (iOS 7 frosted bars), no textures.",
      prompt:
        "Design a Metro/iOS7 hybrid home: black or white ground, large thin type, a few saturated live tiles, hairline icons, no shadows, no textures, no skeuomorphic materials, generous padding, one accent per tile.",
      css: `body{background:#111;color:#fff;font-family:"Segoe UI","Helvetica Neue",sans-serif;font-weight:200}
h1{font-size:72px;letter-spacing:-.03em;font-weight:200}
.tile{background:#00a4ef;min-height:160px;padding:16px;font-weight:400}
.hair{border-top:1px solid rgba(255,255,255,.25)}`,
      dont: [
        "Do not add leather, linen, or gloss gel",
        "Do not use heavy drop shadows",
        "Do not use ultra-thin type at small sizes (illegible)",
        "Do not mix more than 4 tile colors without a system",
      ],
      constraints: "Light type only at display sizes. Body at 400+. Contrast on pastels checked. Icons optically aligned.",
    },
  },
  {
    id: "material",
    index: 11,
    yearStart: 2014,
    yearEnd: 2017,
    era: "System",
    title: "Material Design",
    short: "Material",
    subtitle: "Paper, ink, and elevation — Google’s physics for UI.",
    accent: "#6200ea",
    ink: "#212121",
    paper: "#fafafa",
    thesis:
      "Google’s Material Design (2014) put depth back as a rulebook: one digital paper, ink for content, controlled elevation, meaningful motion. It was the first truly planetary design system.",
    story:
      "After a decade of inconsistent Google products, Material offered a shared physics. Cards cast shadows on a 0–24dp elevation scale. Color was bold and indexed (500s, A200s). Motion was not decoration; it showed how a surface transformed. Roboto and later Product Sans / Google Sans carried the voice. Android, then the web (Materialize, MDC), then every bootstrap theme on earth absorbed the card. Critics said everything looked like a Google app. That was the point, and the limit.",
    aftermath:
      "Material You (2021) personalized the palette. Fluent, Carbon and every token system after 2014 owes Material the idea that elevation, motion and color are documented physics, not vibes.",
    examples: [
      { name: "Material Design 1 guidelines", year: "2014", note: "The book of paper and ink" },
      { name: "Android Lollipop", year: "2014", note: "OS as demonstration" },
      { name: "Inbox / early Material web", year: "2014–16", note: "Cards at consumer scale" },
    ],
    agent: {
      aliases: ["Material", "MD1", "cards and elevation", "paper and ink"],
      intent: "UI is sheets of digital paper. Elevation explains focus. Motion explains origin and destination.",
      tokens: {
        bg: "#fafafa",
        ink: "#212121",
        accent: "#6200ea",
        secondary: "#03dac6",
        error: "#b00020",
      },
      type: {
        display: "Roboto / Google Sans, 24–48sp, 400–500",
        body: "Roboto 14–16sp, 1.5, 400",
        meta: "overline 10–12sp, tracking wide, 500",
      },
      layout:
        "8dp grid. App bar + floating action button. Cards as the unit of content. 16/24dp side gutters. Snackbars, not modal dialogs, for low-stakes feedback.",
      motion:
        "Standard easing (cubic-bezier(.4,0,.2,1)), 200–300ms most, 375ms complex. Shared-element transitions. FAB morphs.",
      stack: "dp units, elevation shadows (not blur glass), 8dp rhythm, system icons 24dp.",
      prompt:
        "Design a 2015 Material screen: 8dp grid, white paper cards at 2–8dp elevation, a saturated 500 primary, a circular FAB, Roboto, snackbar, no skeuomorphic texture, no Metro tiles, no glassmorphism.",
      css: `:root{--p:#6200ea;--ink:#212121;--bg:#fafafa}
body{background:var(--bg);font-family:Roboto,Arial,sans-serif;color:var(--ink)}
.card{background:#fff;border-radius:4px;box-shadow:0 2px 2px rgba(0,0,0,.14),0 3px 1px -2px rgba(0,0,0,.2)}
.fab{width:56px;height:56px;border-radius:50%;background:var(--p);color:#fff;box-shadow:0 6px 10px rgba(0,0,0,.14)}`,
      dont: [
        "Do not invent random shadow values — use the elevation scale",
        "Do not use a 24px card radius (that is later MD3)",
        "Do not place more than one FAB",
        "Do not ignore the 8dp grid",
      ],
      constraints: "8dp baseline. Touch 48dp. Color contrast on 500 swatches verified. Motion has an origin.",
    },
  },
  {
    id: "brutalism",
    index: 12,
    yearStart: 2014,
    yearEnd: 2018,
    era: "Revolt",
    title: "Brutalism & Anti-Design",
    short: "Brutal",
    subtitle: "Raw HTML energy against the template web.",
    accent: "#f3e500",
    ink: "#000000",
    paper: "#efefef",
    thesis:
      "A cohort of designers rejected Bootstrap polish. Sites looked unfinished on purpose: default type, colliding type sizes, visible structure, ugly on first glance, precise on second.",
    story:
      "The word was borrowed from concrete, and it did not always fit, but it named a feeling. Bloomberg Businessweek’s digital experiments, PASSPORT, the early work around it’s nice that, Pascal Cogan, and a wave of agency and fashion sites treated the default stylesheet as a material. Simultaneously, ‘brutalist websites’ catalogues collected things that were merely raw. The serious end was close to art direction: systems that looked unstable but were tightly paced. It was a class revolt against the interchangeable SaaS landing page — and it worked long enough to be absorbed by the same industry it mocked.",
    aftermath:
      "The New Ugly and Y2K revival of 2019–2024 are descendants. So is every ‘intentionally broken’ fashion ecommerce site. The risk is cruelty to readers in the name of attitude.",
    examples: [
      { name: "Brutalistwebsites.com", year: "2014+", note: "The catalogue that named a feed" },
      { name: "Bloomberg Businessweek digital", year: "2010s", note: "Editorial risk at scale" },
      { name: "PASSPORT / related studio work", year: "2010s", note: "Anti-template art direction" },
    ],
    agent: {
      aliases: ["web brutalism", "anti-design", "raw HTML", "new ugly precursor"],
      intent: "Expose structure. Make the template impossible. Attitude is a layout decision, not a sticker.",
      tokens: {
        bg: "#efefef",
        ink: "#000000",
        accent: "#f3e500",
        link: "#0000ff",
        hot: "#ff2a00",
      },
      type: {
        display: "Times, Arial, or a default stack at uncomfortable scale (80–200px)",
        body: "system default or Times, 16–20px, sometimes colliding",
        meta: "browser-default underline links, or mono dump",
      },
      layout:
        "No cards. Elements crash the edge. Mixed alignment. Visible <hr> and native controls. Asymmetry that does not resolve into a magazine grid unless you look twice.",
      motion: "None, or ugly default. Occasional jitter or hard snap. Do not use Awwwards easing packs.",
      stack: "Hand HTML/CSS. Native form controls. Few dependencies. System fonts preferred.",
      prompt:
        "Design a brutalist editorial page: system fonts only, a yellow warning slab, Times at 140px colliding with a native checkbox, default blue links, no border-radius, no shadows, no hero photograph, no three-column features.",
      css: `body{background:#efefef;color:#000;font-family:Times,serif;margin:8px}
h1{font-family:Arial,Helvetica,sans-serif;font-size:18vw;line-height:.8;background:#f3e500;display:inline}
a{color:#00f}
button{all:revert}`,
      dont: [
        "Do not use a design system kit",
        "Do not ‘pretty up’ native controls",
        "Do not add tasteful spacing to hide the crash",
        "Do not make it unreadable just to win an attitude contest",
      ],
      constraints: "Still keyboardable. Still contrast-safe for body copy. Shock is for display type, not for the contract.",
    },
  },
  {
    id: "design-systems",
    index: 13,
    yearStart: 2014,
    yearEnd: 2020,
    era: "Infrastructure",
    title: "Design Systems",
    short: "Systems",
    subtitle: "Tokens, components, and the product as a language.",
    accent: "#d97706",
    ink: "#18181b",
    paper: "#f4f4f5",
    thesis:
      "As products sprawled across platforms, teams stopped designing pages and started designing languages: Carbon, Polaris, Lightning, Atlassian, Material, Fluent, the W3C Design Tokens spec.",
    story:
      "NASA’s standards and early pattern libraries existed, but 2014–2018 is when systems became an org chart. Salesforce Lightning, Shopify Polaris, IBM Carbon, Atlassian, and Airbnb’s internal work treated color, type, space and components as versioned infrastructure. Brad Frost’s atomic design gave a vocabulary. Storybook gave a room. Tokens (Theo, Style Dictionary, later DTCG) made a button’s padding a data problem. The visual look of this era is oddly consistent: reserved neutrals, one accent, 8px space, component galleries. The real artifact is not the look. It is the governance.",
    aftermath:
      "Tokens are now assumed. The unsolved problem is taste: a perfect system can still produce a dead product. The best systems encode opinion, not only consistency.",
    examples: [
      { name: "Salesforce Lightning / Shopify Polaris", year: "2015–18", note: "Systems as product infrastructure" },
      { name: "IBM Carbon", year: "2017+", note: "Enterprise language, public" },
      { name: "Design Tokens / Style Dictionary", year: "2017–20", note: "Values become data" },
    ],
    agent: {
      aliases: ["design systems", "tokens", "atomic design", "component library"],
      intent: "Encode decisions so many surfaces stay one product. Opinionated defaults over infinite theming.",
      tokens: {
        bg: "#f4f4f5",
        ink: "#18181b",
        accent: "#d97706",
        line: "#d4d4d8",
        surface: "#ffffff",
      },
      type: {
        display: "Product sans 600, 28–36px, tracking tight",
        body: "16px / 24px, 400, 65ch",
        meta: "12px medium, uppercase optional, token names in mono",
      },
      layout:
        "App shell: nav + content + optional inspector. Forms on an 8px grid. Component states (hover, focus, disabled, error, loading) are first-class, not afterthoughts.",
      motion: "Short, functional, documented durations (100/160/240). No hero animation in a system gallery.",
      stack: "Tokens JSON → CSS variables. Storybook. Contrast tooling. Icon set at 16/20/24.",
      prompt:
        "Design a design-system docs page for a fictional product language: token table, type ramp, 8px spacing scale, one amber accent, component states listed, IBM/Polaris seriousness, no marketing hero, no illustrations of people high-fiving.",
      css: `:root{--space-1:4px;--space-2:8px;--space-3:16px;--ink:#18181b;--accent:#d97706;--line:#d4d4d8}
.btn{height:40px;padding:0 16px;border-radius:4px;background:var(--accent);color:#18181b;font-weight:600}
.token{font-family:ui-monospace,monospace;font-size:12px;border:1px solid var(--line);padding:8px}`,
      dont: [
        "Do not ship a component without empty, loading, and error states",
        "Do not use magic numbers outside the space scale",
        "Do not theme every color ad hoc",
        "Do not present the system as a marketing landing page",
      ],
      constraints: "Every color has a token name. Focus states visible. 4.5:1 body contrast. Icons optical-sized.",
    },
  },
  {
    id: "variable-kinetic",
    index: 14,
    yearStart: 2016,
    yearEnd: 2021,
    era: "Type",
    title: "Variable & Kinetic Type",
    short: "Variable",
    subtitle: "The letter becomes an animation timeline.",
    accent: "#e11d48",
    ink: "#0f0a0b",
    paper: "#fff7ed",
    thesis:
      "Variable fonts (2016) and a wave of kinetic identities made type the most alive material on the page. Weight, width and custom axes could respond to scroll, hover and sound.",
    story:
      "OpenType 1.8 shipped variable fonts. Apple, Google, Microsoft and Adobe agreed. Suddenly one file could be a family. Typographers (Grilli Type, Dinamo, Underware, Klim) and studios (Dia, Studio Dumbar’s heirs, Collins, DixonBaxi) built identities that breathe. On the web, font-variation-settings plus scroll and pointer turned wordmarks into instruments. This sits beside, not inside, the design-system era: systems want stable ramps; kinetic type wants a performance. The best work holds both — a static fallback, a living display.",
    aftermath:
      "Every serious brand toolkit now asks whether the wordmark has a motion spec. Performance and licensing remain the brakes.",
    examples: [
      { name: "OpenType variable fonts spec", year: "2016", note: "One file, many voices" },
      { name: "GSAP + scroll-driven wordmarks", year: "2017–21", note: "Type as interaction" },
      { name: "Dinamo / Grilli / Klim releases", year: "2010s", note: "Foundries as identity partners" },
    ],
    agent: {
      aliases: ["variable fonts", "kinetic identity", "responsive typography", "OTVAR"],
      intent: "Let the letter move inside a designed range. Motion is an axis, not an aftereffect.",
      tokens: {
        bg: "#fff7ed",
        ink: "#0f0a0b",
        accent: "#e11d48",
        mute: "#9a8b7a",
        paper: "#fff7ed",
      },
      type: {
        display: "A variable sans or serif with weight + width axes, 80–200px, optical sizing on",
        body: "The same family at 400, 18–20px, or a quiet text companion",
        meta: "tabular, small, static — do not animate captions",
      },
      layout:
        "Type is the hero object. Huge word, tiny supporting rail. Plenty of stage. Avoid boxing the wordmark in a card.",
      motion:
        "Map scroll or pointer X to wght/wdth. 1–2 axes max in public UI. Spring or ease-out, 400–800ms. Always a static rest state.",
      stack: "woff2 variable, font-variation-settings, size-adjust, optional splitting for performance.",
      prompt:
        "Design a kinetic identity page: one variable wordmark that interpolates weight with pointer X, warm paper ground, rose accent, no other decoration, a small static legend of the axes, respects reduced motion by freezing at wght 500.",
      css: `@font-face{font-family:Var;src:url(face.woff2) format("woff2-variations");font-weight:100 900}
.mark{font-family:Var,sans-serif;font-size:18vw;line-height:.8;font-variation-settings:"wght" var(--w,400),"wdth" var(--d,100)}
@media(prefers-reduced-motion:reduce){.mark{font-variation-settings:"wght" 500,"wdth" 100}}`,
      dont: [
        "Do not animate every word on the page",
        "Do not ignore reduced motion",
        "Do not use three custom axes in a UI paragraph",
        "Do not hide the static fallback",
      ],
      constraints: "Subset the font. Fallback metrics matched. Body text never dances. Licensing allows web embedding.",
    },
  },
  {
    id: "dark-glass",
    index: 15,
    yearStart: 2018,
    yearEnd: 2022,
    era: "Atmosphere",
    title: "Dark Mode, Glass, Spatial UI",
    short: "Glass",
    subtitle: "The interface becomes a climate.",
    accent: "#7dd3fc",
    ink: "#e5e7eb",
    paper: "#07080c",
    thesis:
      "OLED, night shift and Apple’s 2018 dark mode made darkness a system setting. Frosted glass, blur, and later visionOS spatial panels turned UI into weather sitting on content.",
    story:
      "Dark themes left the developer IDE and became a consumer expectation. macOS Mojave, Android Q, and a thousand CSS prefers-color-scheme implementations shipped in a rush. In parallel, iOS control center, Windows Fluent acrylic, and a wave of ‘glassmorphism’ (2020, often credited to a Dribbble weather) put translucent panes over colorful blurs. Much of it was decorative. The serious thread is spatial: UI as panels in a world, content visible through them, hierarchy by energy and blur, not by drop shadow on white paper. visionOS (2023) is the institutional version of this bet.",
    aftermath:
      "Glass without hierarchy became a cliché — one this archive refuses to use as a default. Used with restraint, translucency still solves a real problem: showing that a layer sits above a living world.",
    examples: [
      { name: "macOS Mojave Dark Mode", year: "2018", note: "Dark as a system, not a skin" },
      { name: "Fluent Acrylic / iOS materials", year: "2017–20", note: "Blur as material" },
      { name: "visionOS panels", year: "2023", note: "Glass with lighting and gaze" },
    ],
    agent: {
      aliases: ["dark mode", "glassmorphism", "acrylic", "spatial panels"],
      intent: "Layers sit in a climate. Translucency must reveal a real world behind, not a gradient sticker.",
      tokens: {
        bg: "#07080c",
        ink: "#e5e7eb",
        accent: "#7dd3fc",
        glass: "rgba(255,255,255,.08)",
        line: "rgba(255,255,255,.12)",
      },
      type: {
        display: "tight grotesk, 400–500, never ultra-thin on dark at small sizes",
        body: "15–16px, slightly higher brightness than you think, 1.5",
        meta: "desaturated, not #888 on #000",
      },
      layout:
        "Content full-bleed behind. Panels float with padding from the viewport edge. One glass level, not five. Light comes from a direction.",
      motion: "Panels ease in with a slight scale (0.98→1). Blur can fade on. Avoid perpetual floating bob.",
      stack: "prefers-color-scheme, backdrop-filter with opaque fallback, OKLCH for dark ramps, no pure #000 text on #fff glass.",
      prompt:
        "Design a spatial dark utility panel: charcoal void, one frosted panel over a real photograph or 3D scene, 1px light edge, ice-blue accent used once, readable gray body, no neon purple gradient, no stacked glass cards.",
      css: `:root{--bg:#07080c;--ink:#e5e7eb}
body{background:var(--bg);color:var(--ink)}
.panel{background:rgba(20,22,28,.62);backdrop-filter:blur(18px);border:1px solid rgba(255,255,255,.12);border-radius:16px}
@media(prefers-reduced-transparency:reduce){.panel{background:#16181f;backdrop-filter:none}}`,
      dont: [
        "Do not put glass on glass on glass",
        "Do not use a purple-blue mesh gradient as a personality",
        "Do not set body text to #888 on near-black",
        "Do not skip the opaque fallback",
      ],
      constraints: "Contrast on the actual blurred result, not the CSS color. Reduced transparency respected. Accent once.",
    },
  },
  {
    id: "immersive-webgl",
    index: 16,
    yearStart: 2015,
    yearEnd: 2026,
    era: "Realtime",
    title: "Immersive WebGL",
    short: "WebGL",
    subtitle: "The site as a navigable world.",
    accent: "#d4e85a",
    ink: "#ece4d4",
    paper: "#0c0a08",
    thesis:
      "WebGL, Three.js, and a generation of creative developers turned marketing sites into realtime spaces. Scroll became a camera. The page became a set.",
    story:
      "WebGL 1 landed in 2011; the cultural wave is later. Bruno Simon’s experimental driving portfolio, Active Theory’s campaign worlds, Lusion, Resn, and Awwwards-circuit flagships proved a site could have lighting, physics and a point of view. Shaders — once a games skill — became a graphic design material: grain, chromatic aberration, signed-distance type, fluid simulations. The movement’s vice is spectacle without content; its virtue is returning authorship of space to the web after a decade of cards. This archive is built inside that bet.",
    aftermath:
      "Performance, accessibility and mobile GPUs are the adult constraints. The next turn is not ‘more particles’ — it is worlds that still work as documents.",
    examples: [
      { name: "Bruno Simon / experimental portfolios", year: "2019+", note: "Playable site as identity" },
      { name: "Active Theory / Lusion / Resn", year: "2015–24", note: "Campaign as world" },
      { name: "Three.js as vernacular", year: "2010s–20s", note: "The common engine" },
    ],
    agent: {
      aliases: ["WebGL sites", "creative dev", "scrollition", "shader graphic design"],
      intent: "Space is the layout. Camera, light and material carry hierarchy. The document remains reachable.",
      tokens: {
        bg: "#0c0a08",
        ink: "#ece4d4",
        accent: "#d4e85a",
        copper: "#c45c26",
        mute: "#8a8174",
      },
      type: {
        display: "editorial serif at huge size over the scene, or type as a mesh",
        body: "small grotesk HUD, never competing with the world",
        meta: "mono coordinates, fps, or archival labels",
      },
      layout:
        "Full-viewport stage + HUD. Content in an inspector, not on the geometry. Scroll or drag maps to a camera path. A 2D fallback list exists.",
      motion:
        "Camera lerp, not snap. 0.08–0.12 damping. World moves slower than UI. Reduced motion: static camera, instant cuts.",
      stack: "three r160+, custom GLSL, instanced meshes, compressed textures, progressive enhancement.",
      prompt:
        "Design a WebGL archive: warm black void, a helical path of relic panels, copper and phosphor accents, film grain shader, scroll-driven camera, HUD in serif/mono, inspector drawer, no purple neon, no default OrbitControls cube demo look.",
      css: `html,body{height:100%;margin:0;background:#0c0a08;color:#ece4d4}
#stage{position:fixed;inset:0;z-index:0}
.hud{position:relative;z-index:2;font-family:ui-monospace,monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase}`,
      dont: [
        "Do not ship a spinning cube and call it a concept",
        "Do not trap content inside the canvas only",
        "Do not ignore mobile GPU budgets (instance, don’t clone)",
        "Do not autoplay audio in the world",
      ],
      constraints: "60fps on a mid laptop. Keyboard access to every relic. Fallback list if WebGL fails. Reduced motion path.",
    },
  },
  {
    id: "new-ugly",
    index: 17,
    yearStart: 2018,
    yearEnd: 2024,
    era: "Revival",
    title: "New Ugly & Y2K Revival",
    short: "Revival",
    subtitle: "Chrome, clash, and the refusal of good taste.",
    accent: "#ff4d9a",
    ink: "#0a0a0a",
    paper: "#c8f542",
    thesis:
      "A post-Instagram generation pulled 90s/00s vernacular back through high craft: metallic type, acid cores, Comic Sans as a weapon, and layouts that look accidental and are not.",
    story:
      "While systems culture professionalized, fashion, music and youth culture went the other way. The ‘New Ugly’ (often discussed around 2017–2020) and the Y2K revival treated low taste as a resource. Studios and independent designers mixed cyber chrome, butterfly trails, inflatable type, and brutalist crash with expensive production. It is distinct from 90s maximalism because the people making it know the rules; they are quoting. On the web this looks like overlapping type at extreme scale, clashing web fonts, metallic CSS, and motion that feels like a ripped DVD menu. It is easy to fake and hard to pace.",
    aftermath:
      "By 2024 the revival is itself a template. The living part is still useful: permission to let identity be loud, local, and slightly wrong.",
    examples: [
      { name: "Fashion / music campaign sites", year: "2018–23", note: "High craft, low manners" },
      { name: "Y2K chrome in brand identities", year: "2020–24", note: "Nostalgia as a finish" },
      { name: "New Ugly editorial experiments", year: "2017–21", note: "Clash as a system" },
    ],
    agent: {
      aliases: ["New Ugly", "Y2K revival", "anti-taste", "chrome type"],
      intent: "Quote low vernacular through high control. Clash is composed. Nostalgia is a finish, not the idea.",
      tokens: {
        bg: "#c8f542",
        ink: "#0a0a0a",
        accent: "#ff4d9a",
        chrome: "#e8e8e8",
        night: "#120018",
      },
      type: {
        display: "mixed: a chrome display + a default Comic/Arial crash + a luxury serif",
        body: "surprisingly readable 16–18px, or intentionally too big",
        meta: "star dingbats, outlined type, inflatable letters",
      },
      layout:
        "Overlaps. Cropped words. Stickers. One poisonous bright field. Break the viewport. Repeat a motif until it becomes a beat.",
      motion: "DVD-menu energy: spins, elastic overshoot, trailers. Or none, just crash. Pick a lane.",
      stack: "Variable display faces, SVG chrome, CSS filters, optional WebGL metal. Still: semantic HTML underneath.",
      prompt:
        "Design a Y2K-revival editorial cover: acid chartreuse ground, pink outline type overlapping a luxury serif, a chrome word, one butterfly or star motif used as a beat, no tasteful navy, no Inter, no card grid.",
      css: `body{background:#c8f542;color:#0a0a0a;font-family:Arial,Helvetica,sans-serif}
h1{font-size:22vw;line-height:.75;color:transparent;-webkit-text-stroke:2px #ff4d9a;margin-left:-6vw}
.serif{font-family:Georgia,serif;font-style:italic;mix-blend-mode:multiply}`,
      dont: [
        "Do not be randomly ugly — compose the clash",
        "Do not use this for a banking checkout",
        "Do not forget a readable path for the actual information",
        "Do not download a ‘Y2K pack’ and stop thinking",
      ],
      constraints: "One serious reading path. Alt text. Motion optional. Brand risk is the point — know who it is for.",
    },
  },
  {
    id: "bento-spatial",
    index: 18,
    yearStart: 2022,
    yearEnd: 2025,
    era: "Object",
    title: "Bento & Spatial Computing",
    short: "Bento",
    subtitle: "Tiles with manners, and panels in air.",
    accent: "#5b8def",
    ink: "#141414",
    paper: "#f6f5f2",
    thesis:
      "Apple’s 2022–24 marketing, visionOS, and a thousand product sites popularized the bento: a neat mosaic of rounded modules. Beside it, spatial computing asked those modules to hang in a room.",
    story:
      "The bento is older than the meme (dashboards, Windows tiles, Nintendo), but Apple’s product pages and iOS 16–18 widgets made it the default composition for ‘here are many capabilities.’ It is a Compare/Monitor surface pretending to be a poster: aligned cells, one hero cell, the rest supporting. In parallel, visionOS, Quest and a new round of AR kits put those cells on glass plates in space, with lighting that reacts to the room. The look is calm, rounded, photographic, slightly airless. It is very good at inventory. It is very bad at argument.",
    aftermath:
      "Already a cliché in AI product marketing. Still the right composition when the user is choosing among objects rather than reading a story.",
    examples: [
      { name: "Apple product marketing bentos", year: "2022–24", note: "Capability as a mosaic" },
      { name: "iOS widgets / visionOS windows", year: "2022–24", note: "Modules in a place" },
      { name: "Spatial panel systems", year: "2023–25", note: "UI with a horizon line" },
    ],
    agent: {
      aliases: ["bento grid", "spatial computing UI", "widget mosaic", "visionOS"],
      intent: "Inventory objects in a calm mosaic. One cell leads. In space, panels have physical size and a horizon.",
      tokens: {
        bg: "#f6f5f2",
        ink: "#141414",
        accent: "#5b8def",
        cell: "#ffffff",
        line: "#e7e4dc",
      },
      type: {
        display: "tight grotesque 500–600, 32–48px, tracking -0.03em",
        body: "15–17px, neutral grotesk, short lines inside cells",
        meta: "11–12px, medium, not uppercase unless a system label",
      },
      layout:
        "CSS grid with 2–4 columns, varied cell spans (8/4, 6/6, 4/4/4). Large consistent radius (22–28px) on cells only. Photos crop to the cell. In spatial mode, 1–3 panels, not a wall of apps.",
      motion: "Cells do not bounce independently. Shared timing. Spatial: gentle parallax, no carnival float.",
      stack: "CSS grid, container queries, high-quality stills, optional 3D device renders. visionOS: system materials.",
      prompt:
        "Design a bento product canvas: warm paper ground, white cells at 24px radius, one 8-span photo cell, three supporting cells with short labels, no icons-on-gradients, no equal three-up marketing row, no glass on every cell.",
      css: `.bento{display:grid;grid-template-columns:repeat(12,1fr);gap:12px}
.cell{background:#fff;border-radius:24px;padding:22px;border:1px solid #e7e4dc}
.span8{grid-column:span 8}.span4{grid-column:span 4}
@media(max-width:700px){.span8,.span4{grid-column:span 12}}`,
      dont: [
        "Do not make every cell the same size",
        "Do not put a glass gradient in each tile",
        "Do not use this to tell a long historical story (wrong surface)",
        "Do not hang more than a few panels in a spatial scene",
      ],
      constraints: "One focal cell. Text in cells stays short. Radius consistent. Mobile stacks without orphaning meaning.",
    },
  },
  {
    id: "ai-native",
    index: 19,
    yearStart: 2022,
    yearEnd: 2026,
    era: "Agent",
    title: "AI-Native & Agent UI",
    short: "Agents",
    subtitle: "The interface is a conversation with tools, traces, and doubt.",
    accent: "#c45c26",
    ink: "#ece4d4",
    paper: "#14110e",
    thesis:
      "Generative models made a new primary surface: a thread where language calls tools. The design problem is no longer only screens and states. It is turn-taking, provenance, interruption, and showing your work.",
    story:
      "ChatGPT (2022) reset consumer expectations overnight: a single field, a transcript, a blinking cursor. That first shape was a prototype, not a destiny. By 2024–26 the interesting work is elsewhere — copilots that live inside making tools, agents that leave artifacts, traces you can inspect, citations, streaming structure, human approval gates, multiplayer threads. Visual clichés arrived instantly (purple glow, constellation backgrounds, sparkle icons). The actual craft is closer to IDEs, control rooms and editorial desks: dense, interruptible, skeptical. This Agent View is built for that craft. A movement is not a model release. It is a change in what a user thinks an interface owes them.",
    aftermath:
      "Still forming. The likely survivors are not chat bubbles. They are: streaming structure, visible tools, reversible actions, and documents that remain after the conversation ends.",
    examples: [
      { name: "ChatGPT as the default shape", year: "2022–23", note: "Transcript as product" },
      { name: "Copilots inside maker tools", year: "2023–25", note: "Agent as a pane, not a destination" },
      { name: "Agent traces / tool UI", year: "2024–26", note: "Show the work, ask to act" },
    ],
    agent: {
      aliases: ["AI-native UI", "agent interface", "copilot", "tool-using thread"],
      intent: "Turn-taking with tools. Stream structure, not just tokens. Keep a document. Make uncertainty visible.",
      tokens: {
        bg: "#14110e",
        ink: "#ece4d4",
        accent: "#c45c26",
        phosphor: "#d4e85a",
        line: "rgba(236,228,212,.12)",
      },
      type: {
        display: "editorial serif for the artifact, never for the chat chrome",
        body: "readable grotesk 15–16px in the thread",
        meta: "mono for tools, ids, tokens, diffs",
      },
      layout:
        "Thread + artifact. Never chat-only if the work produces a thing. Inspector for traces. Approval is an explicit control, not a paragraph. Streaming content has skeleton structure immediately.",
      motion:
        "Tokens can stream; layout should not jump. Cursor or hairline for ‘still working.’ Reduced motion: static progress, no shimmer carnival.",
      stack: "Server-sent structure, citations, diffs, tool cards, keyboard-first. No sparkle icon as the brand.",
      prompt:
        "Design an agent workspace: warm dark archive, serif for the document, mono for the trace, copper approve button, phosphor for live state, split thread/artifact, visible tool calls, no purple nebula, no sparkle logo, no fake metric tiles.",
      css: `:root{--bg:#14110e;--ink:#ece4d4;--copper:#c45c26;--live:#d4e85a}
body{background:var(--bg);color:var(--ink);font-family:Geist,system-ui,sans-serif}
.artifact{font-family:"Instrument Serif",Georgia,serif}
.trace{font-family:"Geist Mono",ui-monospace,monospace;font-size:12px;color:#8a8174}
.approve{background:var(--copper);color:#14110e;border:0;height:40px;padding:0 16px}`,
      dont: [
        "Do not use a sparkle icon as the identity",
        "Do not hide tool calls behind a shrug",
        "Do not stream unstructured walls if you can stream sections",
        "Do not put monument fake stats on an agent landing page",
      ],
      constraints: "Every action reversible or confirmed. Provenance next to claims. Keyboard path. Artifact survives the thread.",
    },
  },
];
