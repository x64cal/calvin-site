// Your personal info lives here. Edit this file to update the site everywhere.

export const site = {
  name: "Calvin Spear",
  role: "CNA and EMT student",
  location: "Appleton, Wisconsin",
  email: "calvinmspear@gmail.com",
  linkedin: "https://www.linkedin.com/in/calvin-spear-8bb764317",
  github: "", // add your GitHub profile URL here
  resumePdf: "/resume.pdf", // drop a resume.pdf into /public to enable the download button
};

// The About page. Each string is a paragraph. Edit freely.
export const about = {
  lead: "How a kid who taught himself to code ended up headed for the ER.",
  paragraphs: [
    "I got into computers young. Around 2011 I was playing Minecraft and saw someone flying around on a server. I asked how, and the answer was that you either code it yourself or pay someone to do it. I couldn't pay, so I taught myself Java and figured it out. That was the start. I spent years after that messing with code, running servers, taking games apart to see how they worked, and building whatever caught my attention.",
    "Somewhere along the way the field changed under me. AI got good enough that a lot of the hands-on programming I loved started feeling automated, and honestly it left me uneasy about where all of it is heading. I still know the stuff and I still tinker, but I didn't want to spend my life behind a screen chasing something that felt like it was pulling away from people instead of toward them.",
    "What actually turned me was the road. I've watched motorcycle crashes hurt people close to me, I lost a friend to one, and in July 2026 I went down hard myself and ended up having surgery on my leg. Being on the patient side of it stuck with me. I walked away from something I probably shouldn't have, and I came out of it wanting to be the person who shows up for someone on their worst day.",
    "So now I'm pointed at medicine. CNA today, EMT this spring, nursing after that, and I'm aiming for emergency and trauma care. Same obsessive, figure-it-out-myself streak I had as a kid, just aimed at people now instead of blocks on a screen.",
  ],
};

// The SBAR handoff on the home page. Keep each part to a sentence or two.
export const sbar = {
  situation:
    "Certified Nursing Assistant working overnight shifts at St. Joseph Residence in New London, Wisconsin.",
  background:
    "Nursing Assistant graduate from Fox Valley Technical College, BLS certified, with a self-taught programming background that started with Java and now includes Swift and Python.",
  assessment:
    "Steady on nights, good with residents and families, and quick with new systems and equipment. Starting EMT in spring 2027 and phlebotomy in summer 2027.",
  recommendation:
    "On track for an ER tech role, then the FVTC Nursing ADN and work as an emergency or trauma RN. Open to ER tech and patient care tech roles in the Fox Valley.",
};

export const certifications = [
  { name: "Certified Nursing Assistant (CNA)", issuer: "Wisconsin Nurse Aide Registry", date: "Dec 2026" },
  { name: "BLS Provider (CPR and AED)", issuer: "American Heart Association", date: "Jun 2026, expires Jun 2028" },
  { name: "CompTIA A+", issuer: "CompTIA", date: "" },
];

export const experience = [
  {
    title: "Certified Nursing Assistant",
    org: "St. Joseph Residence, New London, WI",
    dates: "Nov 2026 to present",
    points: [
      "Provide overnight (NOC) resident care in a long-term care setting",
      "Take and record vital signs and report changes in condition to nursing staff",
      "Assist with mobility, transfers, repositioning, and fall prevention during rounds",
      "Help residents with ADLs and support residents with dementia",
      "Document care and follow infection control and resident rights standards",
    ],
  },
  {
    title: "Food Server",
    org: "Lifespark Senior Living",
    dates: "Jun 2026 to Oct 2026",
    points: [
      "Served meals to senior living residents",
      "Completed training in dementia care, resident rights, and food safety",
    ],
  },
];

export const education = [
  { school: "Fox Valley Technical College", detail: "Nursing Assistant (completed Fall 2026). EMT, Spring 2027. Nursing ADN prerequisites in progress." },
  { school: "New London High School", detail: "Diploma, 2022" },
];

export const skills = {
  patientCare: [
    "Vital signs",
    "SpO2 monitoring",
    "Patient transfers",
    "Activities of daily living",
    "Dementia care",
    "Infection control",
    "BLS",
    "AED",
  ],
  emt: [
    "Patient assessment",
    "Oxygen administration",
    "Bag-valve-mask ventilation",
    "Airway management (OPA/NPA)",
    "Bleeding control",
    "Splinting",
    "Spinal immobilization",
    "Glucometry",
  ],
  tech: ["C++", "Python", "Swift", "Java", "Computer hardware", "Raspberry Pi", "Linux", "macOS", "Git", "Networking"],
  reversing: [
    "x86/x64 assembly",
    "Windows internals and WinAPI",
    "Process memory analysis",
    "Pointer chains and data structures",
    "Pattern and signature scanning",
    "DLL injection and function hooking",
    "IDA, Ghidra, x64dbg",
    "Cheat Engine",
    "ReClass",
  ],
};
