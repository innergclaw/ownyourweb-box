/* =====================================================================
   OWNYOURWEB BOX 01 / SHOWCASE: BRAND SETUP FILE
   Concept redesign for Toronto Yoga Co. (1768 Danforth Ave, Toronto).
   Facts, prices and policies are taken from torontoyogaco.ca (Dec 2026).
   Class descriptions are draft copy for the studio to confirm.
   ===================================================================== */
window.SITE = {

  /* ---------- ESSENTIALS ---------- */
  brand: {
    name: "TYC",
    logo: "",
    title: "Toronto Yoga Co. · Yoga & Pilates on the Danforth (concept)",
    currency: "$",
    legal: "© 2026 Toronto Yoga Co. · Concept redesign by OwnYourWeb, not the official site",
    signoff: "Yoga, Pilates and good vibes on the Danforth",
    concept: true,
    conceptNote: "Concept redesign by OwnYourWeb, not the official Toronto Yoga Co. site",
    officialSite: "https://www.torontoyogaco.ca/"
  },

  commerce: { mode: "links" },

  nav: {
    links: ["Classes", "Schedule", "Studio", "Visit"],
    cta: "Book a class",
    ctaLink: "https://www.torontoyogaco.ca/class-schedule"
  },

  hero: { label: "Yoga and Pilates classes", dragHint: "Swipe to explore" },

  builder: {
    enabled: false,
    title: "",
    hint: "",
    extrasLabel: "",
    addLabel: "Book now",
    options: []
  },

  /* ---------- THE SIX SHOWCASE ITEMS ---------- */
  products: [
    {
      word: "Flow", name: "Vinyasa Yoga", kicker: "Breath-linked movement",
      tagline: "Move with your breath.",
      description: "Flowing sequences that link every movement to an inhale or an exhale, building heat, strength and focus.",
      notes: ["Mat class", "Breath-led", "Builds heat"], price: 29,
      colors: { bg: "#a9552f", bg2: "#b8653d", ink: "#fff4ea", button: "#2e1a12", buttonInk: "#f7dcc6" },
      filters: ["yoga", "energizing"],
      extras: [],
      ingredient: { title: "Props in every room", line: "Blocks, straps and bolsters are provided. Forgot your mat? Rentals are $3." },
      link: "https://www.torontoyogaco.ca/class-schedule",
      images: { product: "img/drink-1.webp", ingredient: "img/ing-1.webp", floater: "img/bit-1.webp" }
    },
    {
      word: "Hatha", name: "Hatha Yoga", kicker: "Classic postures",
      tagline: "Slow down and settle in.",
      description: "Foundational postures held with a steady breath: a grounded practice for strength, balance and awareness.",
      notes: ["Mat class", "Foundations", "Steady pace"], price: 29,
      colors: { bg: "#93b479", bg2: "#a2c08a", ink: "#1c2914", button: "#1c2914", buttonInk: "#e4efd8" },
      filters: ["yoga", "gentle"],
      extras: [],
      ingredient: { title: "Three practice rooms", line: "Including a private outdoor deck for warm-weather classes." },
      link: "https://www.torontoyogaco.ca/class-schedule",
      images: { product: "img/drink-2.webp", ingredient: "img/ing-2.webp", floater: "img/bit-2.webp" }
    },
    {
      word: "Rest", name: "Restorative Yoga", kicker: "Supported, slow and quiet",
      tagline: "Rest is part of the practice.",
      description: "Long, fully supported shapes on bolsters and blankets, designed to calm the nervous system and help you recover.",
      notes: ["Bolsters", "Long holds", "Deep rest"], price: 29,
      colors: { bg: "#8f81a8", bg2: "#9d90b4", ink: "#1b1526", button: "#1b1526", buttonInk: "#ebe4f5" },
      filters: ["yoga", "gentle"],
      extras: [],
      ingredient: { title: "Rest is practice", line: "Slow, supported shapes that give your body time to let go." },
      link: "https://www.torontoyogaco.ca/class-schedule",
      images: { product: "img/drink-3.webp", ingredient: "img/ing-3.webp", floater: "img/bit-3.webp" }
    },
    {
      word: "Core", name: "Mat Pilates", kicker: "Pilates on the mat",
      tagline: "Strength from the centre.",
      description: "Classical and contemporary Pilates on the mat, with small props, focused on core control, posture and mobility.",
      notes: ["Mat class", "Core", "Small props"], price: 29,
      colors: { bg: "#dbcbb8", bg2: "#e5d8c8", ink: "#3a2c28", button: "#3a2c28", buttonInk: "#f4ebe0" },
      filters: ["pilates", "energizing"],
      extras: [],
      ingredient: { title: "Shoes off, please", line: "Leave them in the foyer, arrive five minutes early, and come as you are." },
      link: "https://www.torontoyogaco.ca/class-schedule",
      images: { product: "img/drink-4.webp", ingredient: "img/ing-4.webp", floater: "img/bit-4.webp" }
    },
    {
      word: "Reform", name: "Reformer Pilates", kicker: "Spring-loaded strength",
      tagline: "Resistance, rhythm, control.",
      description: "Full-body Pilates on the reformer, where springs add resistance and support so every movement is precise.",
      notes: ["Reformer", "Grip socks", "Full body"], price: 29,
      colors: { bg: "#483936", bg2: "#574643", ink: "#f4eadc", button: "#dbcbb8", buttonInk: "#2a201e" },
      filters: ["pilates", "energizing"],
      extras: [],
      ingredient: { title: "Grip socks required", line: "For every Reformer class. You can buy or rent a pair at the studio." },
      link: "https://www.torontoyogaco.ca/class-schedule",
      images: { product: "img/drink-5.webp", ingredient: "img/ing-5.webp", floater: "img/bit-5.webp" }
    },
    {
      word: "Teach", name: "Teacher Trainings", kicker: "200-hour Yoga & Pilates",
      tagline: "Grow into a teacher.",
      description: "Comprehensive Yoga and Pilates teacher trainings that blend practical skills with real teaching experience, with a paid apprenticeship path after.",
      notes: ["Yoga 200hr", "Pilates", "Apprenticeship"], price: 2000,
      colors: { bg: "#3e5a39", bg2: "#4a6845", ink: "#eef4e6", button: "#e7d9c4", buttonInk: "#23301f" },
      filters: ["training"],
      extras: [],
      ingredient: { title: "A paid apprenticeship", line: "Graduates can apply to teach at TYC, with real clients and ongoing mentorship." },
      link: "https://www.torontoyogaco.ca/teacher-trainings",
      images: { product: "img/drink-6.webp", ingredient: "img/ing-6.webp", floater: "img/bit-6.webp" }
    }
  ],

  menu: {
    eyebrow: "Classes · six ways to move",
    heading: "Find your flow",
    intro: "Drop in for $29+HST, or save with 5, 10 and 20-class packs that never expire. Unlimited memberships start at $160+HST a month.",
    filters: ["All", "Yoga", "Pilates", "Gentle", "Energizing", "Training"],
    exploreLabel: "View class",
    addLabel: "Book"
  },

  ingredients: {
    eyebrow: "The studio",
    headingTop: "Come as",
    headingDrip: "you are."
  },

  story: {
    label: "Our studio",
    quote: "We believe you deserve a welcoming and supportive space to move, breathe, and reconnect, with yourself and your community.",
    aside: "Since opening the doors to the Danforth studio in 2018, we’ve been uplifted by the love and support of our vibrant community, who continue to show up for themselves and one another."
  },

  footer: {
    signupLink: "",
    heading: "Stay in the flow.",
    text: "Join the mailing list for new classes, workshops, teacher trainings and retreats.",
    signupButton: "Subscribe",
    teaser: "TYC TV · move with us anytime",
    teaserImage: "img/bit-1.webp",
    columns: [
      { label: "Visit",  lines: ["1768 Danforth Ave", "Toronto, ON M4C 1H8", "info@torontoyogaco.ca"] },
      { label: "Before class", lines: ["Arrive 5 minutes early", "Doors lock at start time", "Cancel 12 hours ahead"] },
      { label: "Follow", links: [["Instagram", "https://www.instagram.com/torontoyogaco"], ["Facebook", "https://www.facebook.com/torontoyogaco"], ["TYC TV", "https://torontoyogaco.vhx.tv"]] }
    ]
  }
};
