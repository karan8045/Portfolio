export interface PortfolioMetric {
  value: string;
  suffix?: string;
  label: string;
}

export interface PerspectiveItem {
  name: string;
  shape: "structure" | "ripples" | "sphere";
  title: string;
  copy: string;
  linkLabel: string;
  href: string;
}

export interface ProjectItem {
  slug: string;
  number: string;
  category: string;
  title: string;
  summary: string;
  externalUrl?: string;
  externalLabel?: string;
  badgeText?: string;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  caseStudy: {
    role: string;
    timeline: string;
    overview: string;
    challenge: string;
    solution: string;
    stack: string[];
    outcomes: string[];
  };
}

export interface CompactProjectItem {
  slug: string;
  number: string;
  category: string;
  title: string;
  emphasis?: string;
  externalUrl?: string;
  externalLabel?: string;
  detailsTitle?: string;
  detailsCopy?: string;
  stack: string[];
  overview: string;
}

export interface DisciplineItem {
  label: string;
  title: string;
  description: string;
  strengths: string;
  tools: string;
  note: string;
  pathName: string;
  stages: [string, string, string];
  linkLabel: string;
  href: string;
}

export interface MilestoneItem {
  year: string;
  headline: string;
  copy: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface VideoItem {
  id: string;
  title: string;
  subtitle: string;
  channel: string;
  role: string;
  category: string;
}

export interface SocialSpotlight {
  platform: "instagram" | "linkedin";
  eyebrow: string;
  headingPrefix: string;
  headingEmphasis: string;
  description: string;
  ctaLabel: string;
  href: string;
}

export interface PortfolioConfig {
  identity: {
    firstName: string;
    lastName: string;
    fullName: string;
    siteTitle: string;
    siteDescription: string;
    roleTriplet: string;
    locationBadge: string;
    heroKicker: string;
    heroSubtitle: string;
    sideLabel: string;
    sidePillars: [string, string, string];
    sinceText: string;
    editionText: string;
    portraitImage: string;
    copyrightYear: string;
    footerTagline: string;
    footerOrigin: string;
  };
  navigation: {
    links: { label: string; href: string }[];
    ctaLabel: string;
    ctaHref: string;
  };
  proofStrip: {
    metrics: [PortfolioMetric, PortfolioMetric, PortfolioMetric];
    calloutLabel: string;
    calloutHref: string;
  };
  about: {
    sectionNumber: string;
    sectionTitle: string;
    sectionTag: string;
    headingLines: [string, string];
    headingEmphasis: string;
    lead: string;
    bodyPrefix: string;
    bodyHighlight: string;
    storyLinkLabel: string;
    storyHref: string;
    notes: [string, string, string];
    perspectives: [PerspectiveItem, PerspectiveItem, PerspectiveItem];
    longBio: string[];
  };
  work: {
    sectionNumber: string;
    sectionTitle: string;
    sectionTag: string;
    headingLine: string;
    headingEmphasis: string;
    intro: string;
    featuredProjects: ProjectItem[];
    moreProjects: CompactProjectItem[];
    allWorkLabel: string;
    chapterIndexLinks: { label: string; href: string }[];
  };
  expertise: {
    sectionNumber: string;
    sectionTitle: string;
    sectionTag: string;
    headingLine: string;
    headingEmphasis: string;
    subtitle: string;
    disciplines: DisciplineItem[];
  };
  impact: {
    sectionNumber: string;
    sectionTitle: string;
    sectionTag: string;
    headingLine: string;
    headingEmphasis: string;
    subtitle: string;
    leadMetric: {
      value: string;
      suffix: string;
      title: string;
      description: string;
      linkLabel: string;
      href: string;
    };
    secondaryMetrics: [
      { value: string; suffix: string; title: string; description: string },
      { value: string; suffix: string; title: string; description: string }
    ];
    commonThread: {
      label: string;
      lines: [string, string];
      emphasis: string;
    };
    storyBlock: {
      eyebrow: string;
      headingLine: string;
      headingEmphasis: string;
      copyPrefix: string;
      copyHighlight: string;
      copySuffix: string;
      linkLabel: string;
      href: string;
      milestones: MilestoneItem[];
    };
    perspectives: [PerspectiveItem, PerspectiveItem, PerspectiveItem];
    reachStrip?: {
      eyebrow: string;
      intro: string;
      stats: { value: string; suffix: string; label: string }[];
      disclaimer: string;
    };
  };
  media?: {
    enabled: boolean;
    sectionNumber: string;
    sectionTitle: string;
    sectionTag: string;
    headingLine: string;
    headingEmphasis: string;
    intro: string;
    channelLabel: string;
    channelUrl: string;
    filters: string[];
    videos: VideoItem[];
    spotlights: SocialSpotlight[];
    footerBarLabel?: string;
    footerBarUrl?: string;
  };
  speaking?: {
    enabled: boolean;
    sectionNumber: string;
    sectionTitle: string;
    sectionTag: string;
    stageImage: string;
    stageAlt: string;
    eyebrow: string;
    headingLine: string;
    headingEmphasis: string;
    ctaLabel: string;
    ctaHref: string;
    footnote: string;
    subheading: string;
    description: string;
    topics: string[];
    featuredLinks: { eyebrow: string; title: string; href: string }[];
    contextNote?: string;
  };
  journey: {
    eyebrowLeft: string;
    eyebrowRight: string;
    headingLine: string;
    headingEmphasis: string;
    stops: { period: string; title: string; description: string }[];
  };
  contact: {
    sectionNumber: string;
    sectionTitle: string;
    sectionTag: string;
    availabilityLabel: string;
    headingLine: string;
    headingEmphasis: string;
    ctaLabel: string;
    ctaHref: string;
    note: string;
    socials: { label: string; href: string }[];
  };
}

export const portfolioConfig: PortfolioConfig = {
  identity: {
    firstName: "Karan",
    lastName: "Sharma",
    fullName: "Karan Sharma",
    siteTitle: "Karan Sharma | Full-Stack & Android Developer",
    siteDescription:
      "I build web and Android apps for everyday student life, from tracking attendance to helping classmates connect.",
    roleTriplet: "DEVELOPER. PROBLEM-SOLVER. BUILDER.",
    locationBadge: "BASED IN GAYA, INDIA",
    heroKicker: "FULL-STACK & ANDROID DEVELOPER",
    heroSubtitle:
      "I build web and Android apps for everyday student life, from tracking attendance to helping classmates connect.",
    sideLabel: "01 / FOCUS",
    sidePillars: ["ANDROID APPS", "FULL-STACK WEB", "ALGORITHMS"],
    sinceText: "BUILDING SINCE 2026",
    editionText: "AN ONGOING EXPLORATION ↗",
    portraitImage: "/images/portrait.png",
    copyrightYear: "2026",
    footerTagline: "BUILT WITH INTENT. GROUNDED IN REAL QUESTIONS.",
    footerOrigin: "GAYA, INDIA ↗ THE WORLD",
  },
  navigation: {
    links: [
      { label: "Work", href: "#work" },
      { label: "About", href: "#about" },
      { label: "Journey", href: "#journey" },
    ],
    ctaLabel: "Let’s talk",
    ctaHref: "#contact",
  },
  proofStrip: {
    metrics: [
      { value: "100", label: "LeetCode problems solved" },
      { value: "29", label: "Department spaces in Incognito CUSB" },
      { value: "0", label: "Internet permissions in Attendly" },
    ],
    calloutLabel: "THE NUMBERS.\nTHE REAL-WORLD WORK.",
    calloutHref: "#impact",
  },
  about: {
    sectionNumber: "01",
    sectionTitle: "THE PERSON BEHIND THE WORK",
    sectionTag: "MATHEMATICS. CODE. CAMPUS LIFE.",
    headingLines: ["Start with a real", "campus question."],
    headingEmphasis: "Build what helps.",
    lead: "I build for the student on the other side of the screen, who might have five minutes between classes and one question they need answered.",
    bodyPrefix:
      "I’m Karan Kumar Sharma, a mathematics student with a minor in computer science at the Central University of South Bihar in Gaya. ",
    bodyHighlight:
      "Mathematics taught me to break a problem into smaller questions; coding gave me a way to turn the answers into something a classmate could open on their phone.",
    storyLinkLabel: "Read my story",
    storyHref: "/about",
    notes: ["MATHEMATICS MIND.", "ANDROID & WEB BUILDER.", "OFFLINE-FIRST CRAFT."],
    perspectives: [
      {
        name: "Android",
        shape: "structure",
        title: "Utility that works offline.",
        copy: "From on-device timetable scanning and 75% attendance planning in Attendly to Bluetooth nearby posts in CampusWhisper.",
        linkLabel: "Explore Attendly",
        href: "/work/attendly",
      },
      {
        name: "Full-Stack",
        shape: "ripples",
        title: "Interfaces paired with clear rules.",
        copy: "Web apps like BatchCheck and Incognito CUSB where the UI, database, and access rules work together predictably.",
        linkLabel: "Explore BatchCheck",
        href: "/work/batchcheck",
      },
      {
        name: "Algorithms",
        shape: "sphere",
        title: "Reason through the edge cases.",
        copy: "100 LeetCode problems solved between July and November 2026—focusing on why a solution works and where it can fail.",
        linkLabel: "Read my background",
        href: "/about",
      },
    ],
    longBio: [
      "I’m Karan Kumar Sharma, a mathematics student with a minor in computer science at the Central University of South Bihar in Gaya. Mathematics taught me to break a problem into smaller questions. Coding gave me a way to turn the answers into something a classmate could open on their phone.",
      "A lot of my ideas start on campus. Attendly grew out of a question that sounds simple until classes get cancelled or rescheduled: “How many classes do I need to attend to stay above 75%?” With CampusWhisper, I’ve been exploring a different question: could students nearby start a conversation over Bluetooth when the internet is unreliable?",
      "Next, I want to get better at building Android apps that work offline and backend systems I can rely on. My goal is to put these projects in classmates’ hands, see where they get stuck, and use their feedback to decide what to build next.",
    ],
  },
  work: {
    sectionNumber: "02",
    sectionTitle: "SELECTED WORK",
    sectionTag: "BUILT FOR REAL QUESTIONS.",
    headingLine: "Campus questions first.",
    headingEmphasis: "This is the work.",
    intro:
      "Android utilities, full-stack web apps, and interaction concepts shaped around everyday student and community needs.",
    featuredProjects: [
      {
        slug: "attendly",
        number: "01",
        category: "Android development",
        title: "Attendly",
        summary:
          "“If I miss tomorrow’s class, will I still have 75% attendance?” I built Attendly to answer that question for each subject, even when my phone is offline.",
        externalUrl: "https://github.com/karan8045/Attendly",
        externalLabel: "github.com/karan8045/Attendly",
        badgeText: "KOTLIN · JETPACK COMPOSE · ROOM · ML KIT",
        featured: true,
        caseStudy: {
          role: "Android Developer",
          timeline: "2026",
          overview:
            "An offline-first Android attendance tracker that scans timetables on-device, captures attendance from end-of-class notifications, and exports PDF or Excel reports without requiring an account or internet permission.",
          challenge:
            "A cancelled lecture, an absence, and a class I forgot to mark are three different things. An attendance tracker needs to handle each one correctly before it can tell a student how many classes they can miss or need to attend.",
          solution:
            "I built Attendly in Kotlin with Jetpack Compose and Room. Students can scan a timetable using on-device ML Kit text recognition, then mark themselves present or absent from an end-of-class notification. The attendance calculation uses confirmed classes, and a weekly summary shows exactly how many consecutive classes a student needs to reach 75%.",
          stack: [
            "Kotlin",
            "Jetpack Compose",
            "Room",
            "ML Kit Text Recognition",
            "Android Notifications",
          ],
          outcomes: [
            "The Android source is public on GitHub.",
            "Timetable scanning, attendance tracking, reminders, and PDF or Excel exports all work on-device without an account or internet permission.",
          ],
        },
      },
      {
        slug: "campuswhisper",
        number: "02",
        category: "Android product design",
        title: "CampusWhisper",
        summary:
          "What if students nearby could share an anonymous campus post when the hostel Wi-Fi drops? CampusWhisper explores that idea through Bluetooth discovery and private chat by invitation.",
        badgeText: "CONCEPT PREVIEW · KOTLIN & BLUETOOTH",
        caseStudy: {
          role: "Android Product Designer",
          timeline: "2026",
          overview:
            "Concept and interaction design for an offline-ready campus feed and consent-based nearby chat powered by Bluetooth discovery.",
          challenge:
            "Discovering a post and agreeing to a conversation are two separate decisions. I wanted students to be able to hear from people nearby while keeping control over who can message them privately.",
          solution:
            "I designed a flow where a student discovers a nearby post, sends a chat request, and waits for the recipient to accept before the conversation opens. The proposed Android implementation uses Kotlin and Bluetooth for nearby communication.",
          stack: [
            "Kotlin (Planned)",
            "Bluetooth Discovery (Planned)",
            "Interaction Design",
            "Request-Based Messaging",
          ],
          outcomes: [
            "Concept and interaction design complete.",
            "The case study traces the full flow from discovering a nearby post to accepting or declining a chat request.",
          ],
        },
      },
      {
        slug: "batchcheck",
        number: "03",
        category: "Full-stack web",
        title: "BatchCheck",
        summary:
          "BatchCheck lets someone photograph a medicine strip, confirm its batch number, and check whether it appears in an Indian drug-regulator alert. The result can be read aloud in Hindi or English.",
        externalUrl: "https://github.com/karan8045/BatchCheck",
        externalLabel: "github.com/karan8045/BatchCheck",
        badgeText: "NEXT.JS · TYPESCRIPT · SUPABASE · GEMINI · PYTHON",
        caseStudy: {
          role: "Full-Stack Developer",
          timeline: "2026",
          overview:
            "A mobile-first progressive web app that extracts batch numbers from medicine strip photos, lets users verify the text before searching, checks extracted Indian drug-regulator alert lists, and reads results aloud in Hindi or English.",
          challenge:
            "A single misread character can send someone looking for the wrong batch. The result also needs to show which records were checked, because an alert lookup alone cannot establish that a medicine is safe.",
          solution:
            "I built a mobile-first progressive web app with Next.js, TypeScript, Tailwind CSS, and Supabase Postgres. Gemini extracts the printed details from the photo. The user can correct those details before running the lookup. A Python utility extracts records from regulator PDFs, and the app presents the database result using fixed wording that identifies the source list and publication month.",
          stack: [
            "Next.js",
            "TypeScript",
            "Tailwind CSS",
            "Supabase Postgres",
            "Gemini",
            "Python",
          ],
          outcomes: [
            "The source is public and includes a demo with clearly labelled fictional records.",
            "Visitors can follow a sample batch from the initial scan through confirmation to the source-attributed lookup result.",
          ],
        },
      },
    ],
    moreProjects: [
      {
        slug: "moth",
        number: "04",
        category: "DATING APP DEVELOPER · 2026",
        title: "Moth",
        emphasis: "18+",
        externalUrl: "https://moth-sepia.vercel.app/",
        externalLabel: "Visit Moth",
        stack: ["Web App", "Hybrid Matching"],
        overview:
          "I developed Moth, an 18+ dating web app designed around hybrid matching.",
      },
      {
        slug: "incognito-cusb",
        number: "05",
        category: "FULL-STACK DEVELOPER · 2026",
        title: "Incognito CUSB",
        externalUrl: "https://github.com/karan8045/Incognito-CUSB",
        externalLabel: "View on GitHub",
        detailsTitle: "Inside the architecture",
        detailsCopy:
          "Built for the Central University of South Bihar with 29 department spaces, Prisma + Next.js, and request-based private messaging where a sender writes one introductory message and the recipient decides whether the conversation continues—updated in real time via server-sent events.",
        stack: ["Next.js", "TypeScript", "Prisma", "Server-Sent Events"],
        overview:
          "I built a student forum for the Central University of South Bihar with 29 department spaces and request-based private messaging. A sender can write one introductory message, then the recipient decides whether the conversation continues. I built it with Next.js, TypeScript, Prisma, and server-sent events for real-time updates.",
      },
    ],
    allWorkLabel: "Explore all work",
    chapterIndexLinks: [
      { label: "All work", href: "/work" },
      { label: "About & story", href: "/about" },
      { label: "Impact & metrics", href: "#impact" },
      { label: "Get in touch", href: "#contact" },
    ],
  },
  expertise: {
    sectionNumber: "03",
    sectionTitle: "HOW I THINK & WORK",
    sectionTag: "THREE CORE DISCIPLINES",
    headingLine: "How I work.",
    headingEmphasis: "From question to build.",
    subtitle: "Choose a discipline. Follow the thinking.",
    disciplines: [
      {
        label: "01 / ANDROID DEVELOPMENT",
        title: "Build for everyday campus life.",
        description:
          "I design for campus life, from offline attendance tracking in Attendly to nearby chat in CampusWhisper.",
        strengths:
          "Kotlin · Java · Android Studio · Bluetooth · Local storage (Room)",
        tools: "Kotlin, Java, Android Studio, Jetpack Compose, Room, ML Kit, Bluetooth, local storage",
        note: "Focused on offline-first reliability and simple flows students can use between classes.",
        pathName: "ANDROID DEVELOPMENT",
        stages: [
          "Spot the campus question",
          "Design an offline-first flow",
          "Ship to real phones",
        ],
        linkLabel: "Explore Attendly",
        href: "/work/attendly",
      },
      {
        label: "02 / FULL-STACK WEB DEVELOPMENT",
        title: "Connect UI, data, and rules.",
        description:
          "I build web apps like BatchCheck, where the interface, database, and access rules need to work together.",
        strengths:
          "Next.js · React · Tailwind CSS · Supabase · SQL · GitHub",
        tools: "Next.js, React, TypeScript, Tailwind CSS, Supabase, SQL, Prisma, GitHub",
        note: "Focused on predictable state, explicit source attribution, and clean access boundaries.",
        pathName: "FULL-STACK WEB DEVELOPMENT",
        stages: [
          "Model data & access rules",
          "Keep confirmation in the loop",
          "Present clear, verifiable results",
        ],
        linkLabel: "Explore BatchCheck",
        href: "/work/batchcheck",
      },
      {
        label: "03 / ALGORITHMS & PROBLEM SOLVING",
        title: "Break problems into smaller questions.",
        description:
          "I use my mathematics background to break down problems, reason about edge cases, and explain why a solution works.",
        strengths:
          "Python · C · Data structures & algorithms · LeetCode · Codeforces",
        tools: "Python, C, data structures and algorithms, LeetCode, Codeforces",
        note: "100 LeetCode problems solved between July and November 2026.",
        pathName: "ALGORITHMS & PROBLEM SOLVING",
        stages: [
          "Decompose the constraints",
          "Test the edge cases",
          "Explain why the solution works",
        ],
        linkLabel: "Read my background",
        href: "/about#capabilities",
      },
    ],
  },
  impact: {
    sectionNumber: "04",
    sectionTitle: "THE WORK, IN NUMBERS",
    sectionTag: "VERIFIED MILESTONES FROM 2026",
    headingLine: "Grounded metrics.",
    headingEmphasis: "Real constraints solved.",
    subtitle:
      "Every number below comes directly from public code, deployed builds, or problem-solving practice.",
    leadMetric: {
      value: "100",
      suffix: "",
      title: "LeetCode problems solved.\nStarting from first principles.",
      description:
        "I reached my 100th solved problem in November 2026 after starting LeetCode in July—learning to reason about edge cases and explain why a solution works.",
      linkLabel: "See how I think & work",
      href: "#expertise",
    },
    secondaryMetrics: [
      {
        value: "29",
        suffix: "",
        title: "Department spaces",
        description:
          "I built a dedicated discussion space for each of CUSB’s 29 departments in Incognito CUSB.",
      },
      {
        value: "0",
        suffix: "",
        title: "Internet permissions",
        description:
          "Attendly’s Android app scans timetables, tracks attendance, and exports reports entirely on the device.",
      },
    ],
    commonThread: {
      label: "THE COMMON THREAD",
      lines: ["Break the problem down.", "Respect real constraints."],
      emphasis: "Put it in students’ hands.",
    },
    storyBlock: {
      eyebrow: "EXPERIENCE / CAMPUS TO CODE",
      headingLine: "Mathematics at CUSB.",
      headingEmphasis: "Tools built for classmates.",
      copyPrefix:
        "From my integrated UG–PG degree in Mathematics at CUSB to public Android and full-stack repositories, ",
      copyHighlight: "every project begins with a concrete problem",
      copySuffix:
        " and gets sharper once real students try it.",
      linkLabel: "Read my full story",
      href: "/about",
      milestones: [
        {
          year: "2025",
          headline: "Mathematics at CUSB.",
          copy: "Began my integrated UG–PG degree in Mathematics at the Central University of South Bihar, with a minor in Computer Science.",
        },
        {
          year: "JUL–NOV 2026",
          headline: "My first 100 LeetCode problems.",
          copy: "Started practising in July and reached 100 solved problems in November, learning to explain why a solution works and where it can fail.",
        },
        {
          year: "2026",
          headline: "From campus questions to public code.",
          copy: "Built Attendly for the 75% attendance requirement and BatchCheck to make published medicine-batch alerts easier to look up.",
        },
      ],
    },
    perspectives: [
      {
        name: "On-Device",
        shape: "structure",
        title: "0 internet permissions in Attendly.",
        copy: "Timetable OCR, class tracking, end-of-class reminders, and PDF/Excel export run completely offline on Android.",
        linkLabel: "Explore Attendly",
        href: "/work/attendly",
      },
      {
        name: "Bilingual",
        shape: "ripples",
        title: "2 readout languages in BatchCheck.",
        copy: "BatchCheck can read a medicine-batch lookup result aloud in Hindi or English after the user confirms the batch number.",
        linkLabel: "Explore BatchCheck",
        href: "/work/batchcheck",
      },
      {
        name: "Campus",
        shape: "sphere",
        title: "29 department spaces at CUSB.",
        copy: "Incognito CUSB organizes student conversations by department with consent-based private messaging.",
        linkLabel: "Explore Incognito CUSB",
        href: "/work/incognito-cusb",
      },
    ],
    reachStrip: {
      eyebrow: "ACCESSIBILITY &\nSOURCE HIGHLIGHTS",
      intro: "Verified details across BatchCheck and Incognito CUSB.",
      stats: [
        {
          value: "2",
          suffix: "",
          label: "Readout languages in BatchCheck (Hindi & English)",
        },
        {
          value: "5",
          suffix: "",
          label: "Shipped apps & product explorations in 2026",
        },
      ],
      disclaimer:
        "All metrics reflect verified project architecture, public GitHub repositories, and problem-solving logs from 2026.",
    },
  },
  media: {
    enabled: false,
    sectionNumber: "05",
    sectionTitle: "IDEAS THAT TRAVEL",
    sectionTag: "",
    headingLine: "",
    headingEmphasis: "",
    intro: "",
    channelLabel: "",
    channelUrl: "",
    filters: ["All films"],
    videos: [],
    spotlights: [],
  },
  speaking: {
    enabled: false,
    sectionNumber: "06",
    sectionTitle: "",
    sectionTag: "",
    stageImage: "/images/placeholder-stage.svg",
    stageAlt: "",
    eyebrow: "",
    headingLine: "",
    headingEmphasis: "",
    ctaLabel: "",
    ctaHref: "#contact",
    footnote: "",
    subheading: "",
    description: "",
    topics: [],
    featuredLinks: [],
  },
  journey: {
    eyebrowLeft: "INTERLUDE / STILL BECOMING",
    eyebrowRight: "A JOURNEY IN MOTION",
    headingLine: "Started with math.",
    headingEmphasis: "Kept asking why.",
    stops: [
      {
        period: "2025",
        title: "Mathematics at CUSB",
        description:
          "I began my integrated UG–PG degree in Mathematics at the Central University of South Bihar, with a minor in Computer Science.",
      },
      {
        period: "JULY–NOVEMBER 2026",
        title: "My first 100 LeetCode problems",
        description:
          "I started practising in July and reached 100 solved problems in November, learning to explain why a solution works and where it can fail.",
      },
      {
        period: "2026",
        title: "From campus questions to public code",
        description:
          "I built Attendly to help students plan around the 75% attendance requirement and BatchCheck to make published medicine-batch alerts easier to look up.",
      },
      {
        period: "NEXT",
        title: "Put Attendly in classmates’ hands",
        description:
          "I want to watch classmates scan their own timetables and track a week of classes, then use what trips them up to guide the next release.",
      },
    ],
  },
  contact: {
    sectionNumber: "05",
    sectionTitle: "THE NEXT CHAPTER",
    sectionTag: "LET’S BUILD SOMETHING USEFUL",
    availabilityLabel: "OPEN TO PAID PART-TIME INTERNSHIPS & COLLABORATIONS",
    headingLine: "Something useful\nstarts with ",
    headingEmphasis: "a hello.",
    ctaLabel: "Email me",
    ctaHref: "mailto:contact.karanbusiness@gmail.com",
    note: "I’m especially interested in Python, backend, and Android roles that fit around my college classes—plus campus and student-focused collaborations.",
    socials: [
      { label: "GitHub", href: "https://github.com/karan8045" },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/karan-sharma-k8a0r4a5n",
      },
    ],
  },
};
