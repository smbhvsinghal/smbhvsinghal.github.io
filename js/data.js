/**
 * SAMBHAV SINGHAL — PORTFOLIO DATA & PROJECT REGISTRY
 * ---------------------------------------------------
 * Edit this file anytime to update resume entries or permanently add projects.
 * Projects added via the live "+ Add / Upload Project" UI in the browser are
 * saved in localStorage and can be exported to drop right back into DEFAULT_PROJECTS.
 */

window.PORTFOLIO_DATA = {
  profile: {
    name: "Sambhav Singhal",
    firstName: "Sambhav",
    lastName: "Singhal",
    monogram: "SS",
    handle: "smbhvsinghal",
    tagline: "Curious",
    headlineSub:
      "Data Science, AI/ML & Computer Science undergraduate blending Olympiad-grade mathematical rigor with 1897-rated strategic thinking.",
    location: "India · BITS Pilani / S-Vyasa / Newton School",
    availability: "Incoming Class of 2030 · Open to Research & Builds",
    contact: {
      email: "smbhvsinghal@gmail.com",
      phone: "7351266255",
      githubUrl: "https://github.com/smbhvsinghal",
      githubLabel: "github.com/smbhvsinghal",
      linkedinUrl: "https://www.linkedin.com/in/smbhvsinghal",
      linkedinLabel: "linkedin.com/in/smbhvsinghal",
    },
  },

  curiosityLenses: [
    {
      id: "ai-ds",
      label: "AI & Data Science",
      kicker: "01 // FOCUS",
      statement:
        "Pursuing B.S. in Data Science & AI at BITS Pilani (GPA 9.82) alongside B.Tech CSE (AI/ML), exploring Generative AI, Prompt Engineering, and Data Visualization.",
    },
    {
      id: "olympiads",
      label: "Olympiad Logic",
      kicker: "02 // RIGOR",
      statement:
        "Conditioned on competitive problem solving — Global Rank 21 & 24 in IMO, Global Rank 33 in IEO, and National Rank 257 in NSO.",
    },
    {
      id: "strategy",
      label: "1897-Rated Strategy",
      kicker: "03 // MINDSET",
      statement:
        "State-level qualified U-13 Chess player (peak rating 1897) and Basketball athlete — balancing deep calculation with team adaptability.",
    },
  ],

  education: [
    {
      id: "bits-pilani",
      degree: "Bachelor of Science, Data Science and Artificial Intelligence",
      institution: "Birla Institute of Technology and Science (BITS), Pilani",
      period: "Sep 2026 – Jun 2030",
      metricLabel: "Current GPA",
      metricValue: "9.82",
      trackTag: "Data Science & AI",
      pillars: [
        "Statistical modeling, probability & quantitative reasoning",
        "Artificial Intelligence foundations & algorithmic problem solving",
        "Data Analysis & visual storytelling workflows",
      ],
    },
    {
      id: "svyasa",
      degree:
        "Bachelor of Technology, Computer Science Engineering (Specialization: AI/ML)",
      institution: "S-Vyasa Deemed-to-be University",
      period: "Aug 2026 – May 2030",
      metricLabel: "Track",
      metricValue: "CSE · AI/ML",
      trackTag: "Computer Science",
      pillars: [
        "Core computer science fundamentals in Python & Java",
        "AI & Machine Learning systems specialization",
        "Unix/Linux workflows, Bash scripting & Git tooling",
      ],
    },
    {
      id: "newton",
      degree:
        "B.Tech-Level Certificate-cum-Course (in partnership with S-Vyasa), CSE (AI/ML)",
      institution: "Newton School of Technology",
      period: "Aug 2026 – May 2030",
      metricLabel: "Program",
      metricValue: "Applied AI/ML",
      trackTag: "Industry Engineering",
      pillars: [
        "Hands-on software engineering with HTML5, CSS & modern toolchains",
        "Applied Generative AI & Prompt Engineering practice",
        "Communication, public speaking, debate & team collaboration",
      ],
    },
  ],

  skillGroups: [
    {
      id: "languages",
      label: "Languages",
      icon: "code",
      skills: [
        { name: "Python", note: "Data analysis, automation & AI/ML foundations" },
        { name: "Java", note: "Object-oriented design & algorithmic structure" },
        { name: "Bash", note: "Unix shell scripting & developer automation" },
      ],
    },
    {
      id: "web",
      label: "Web Technologies",
      icon: "globe",
      skills: [
        { name: "HTML5", note: "Semantic document architecture & accessibility" },
        { name: "CSS", note: "Modern layouts, responsive systems & motion UI" },
      ],
    },
    {
      id: "ai-data",
      label: "AI & Data Analytics",
      icon: "spark",
      skills: [
        { name: "Generative AI", note: "Model workflows, synthesis & evaluation" },
        { name: "Prompt Engineering", note: "Structured prompting & reasoning chains" },
        { name: "Data Analysis", note: "Exploratory analysis & pattern extraction" },
        { name: "Data Visualization", note: "Turning metrics into clear visual insight" },
      ],
    },
    {
      id: "tools",
      label: "Tools & Environments",
      icon: "terminal",
      skills: [
        { name: "Git", note: "Branching, history hygiene & collaborative diffs" },
        { name: "GitHub", note: "Repositories, releases & project hosting" },
        { name: "Linux", note: "CLI navigation, permissions & dev workflows" },
        { name: "VS Code", note: "Extensions, debugging & rapid iteration" },
      ],
    },
    {
      id: "communication",
      label: "Communication & Interpersonal",
      icon: "message",
      skills: [
        { name: "Communication", note: "Clear written & technical articulation" },
        { name: "Public Speaking", note: "Structured stage & presentation delivery" },
        { name: "Debate", note: "Constructive argumentation & rapid rebuttal" },
        { name: "Teamwork", note: "Cross-functional alignment & peer execution" },
        { name: "Public Relations", note: "Outreach, representation & coordination" },
        { name: "Adaptability", note: "Thriving across fast-evolving challenges" },
      ],
    },
  ],

  honors: [
    {
      id: "imo",
      name: "International Mathematics Olympiad (IMO)",
      shortName: "IMO",
      organizer: "Science Olympiad Foundation (SOF)",
      years: ["2017", "2019"],
      rankPrimary: "Global Rank 21",
      rankSecondary: "Global Rank 24",
      numericBest: 21,
      scope: "Global",
      detail:
        "Dual top-25 global finishes across 2017 and 2019, demonstrating sustained mathematical problem-solving precision.",
    },
    {
      id: "ieo",
      name: "International English Olympiad (IEO)",
      shortName: "IEO",
      organizer: "Science Olympiad Foundation (SOF)",
      years: ["2017"],
      rankPrimary: "Global Rank 33",
      rankSecondary: null,
      numericBest: 33,
      scope: "Global",
      detail:
        "Top-35 global placement reflecting clarity of expression, comprehension, and analytical verbal reasoning.",
    },
    {
      id: "nso",
      name: "National Science Olympiad (NSO)",
      shortName: "NSO",
      organizer: "Science Olympiad Foundation (SOF)",
      years: ["2017"],
      rankPrimary: "National Rank 257",
      rankSecondary: null,
      numericBest: 257,
      scope: "National",
      detail:
        "Top-300 national placement grounded in scientific reasoning and analytical problem solving.",
    },
  ],

  extracurriculars: {
    chess: {
      title: "Competitive Chess",
      qualification: "State-Level Qualified Player",
      category: "Under-13 (U-13) Category",
      peakRating: 1897,
      ratingCurve: [1180, 1310, 1465, 1590, 1715, 1810, 1897],
      summary:
        "Deep tactical calculation, positional foresight, and calm execution under clock pressure.",
    },
    sports: {
      title: "Basketball",
      role: "Court Athlete & Team Player",
      summary:
        "High-tempo decision-making, court vision, physical stamina, and cohesive team play.",
    },
  },

  /**
   * PROJECT SLOTS — Ready for your uploads & additions.
   * Built-in slots with `isPlaceholder: true` act as clean blueprints until you
   * upload or replace them using "+ Add / Upload Project" or by editing this array.
   */
  defaultProjects: [
    {
      id: "slot-ai-lab",
      slotNumber: "01",
      title: "Generative AI & Prompt Engineering Lab",
      category: "AI / ML",
      status: "Upload Slot Ready",
      year: "2026",
      isPlaceholder: true,
      summary:
        "Reserved space for your upcoming Generative AI, prompt evaluation, or LLM agent builds. Upload screenshots, stack tags, and GitHub links right from the UI.",
      tags: ["Python", "Generative AI", "Prompt Engineering"],
      repoUrl: "",
      liveUrl: "",
      imageData: "",
      notes:
        "Click 'Edit / Replace Slot' or '+ Add Project' to turn this architectural blueprint into a live project showcase with cover art and links.",
    },
    {
      id: "slot-data-viz",
      slotNumber: "02",
      title: "Data Analysis & Visualization Showcase",
      category: "Data & Viz",
      status: "Upload Slot Ready",
      year: "2026",
      isPlaceholder: true,
      summary:
        "Reserved space for BITS Pilani Data Science & AI notebooks, statistical visualizations, or interactive datasets you publish next.",
      tags: ["Python", "Data Analysis", "Data Visualization"],
      repoUrl: "",
      liveUrl: "",
      imageData: "",
      notes:
        "Ideal for interactive charts, exploratory notebooks, or mathematical modeling studies.",
    },
    {
      id: "slot-systems-chess",
      slotNumber: "03",
      title: "CSE Systems, Web & Strategy Tools",
      category: "Web / Systems",
      status: "Upload Slot Ready",
      year: "2026",
      isPlaceholder: true,
      summary:
        "Reserved space for Java/Bash utilities, HTML5 & CSS web experiences, or Chess/Basketball analytics experiments.",
      tags: ["Java", "Bash", "HTML5", "CSS"],
      repoUrl: "",
      liveUrl: "",
      imageData: "",
      notes:
        "Supports image uploads, live demo links, source code URLs, and full Markdown-style build notes.",
    },
  ],

  themes: [
    {
      id: "ivory",
      name: "Ivory Swiss",
      subtitle: "Light gallery · Editorial serif & cobalt ink",
      swatches: ["#F7F5F0", "#FFFFFF", "#2563EB", "#121316"],
    },
  ],
};
