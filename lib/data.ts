export const profile = {
  name: "Mohammad Yasin",
  role: "iOS Developer",
  location: "Amman, Jordan",
  email: "mohammad.yasinm21@gmail.com",
  phone: "+962 79 854 4324",
  phoneHref: "+962798544324",
  avatar: "/yasin.jpeg",
  cv: "/Mohammad-Yasin-CV.pdf",
  since: 2018,
  tagline:
    "I build iOS apps that millions of people actually use — from retail giants and national payment rails to classrooms across the region.",
  summary:
    "Senior iOS engineer with 8+ years shipping native apps in Swift, Objective-C and SwiftUI. I care about clean architecture, reactive data flow and release pipelines that never block the team — MVVM, VIPER and Combine on the inside, App Store builds on the outside.",
  /**
   * Only real, verified profiles belong here — a social icon that lands on a
   * generic homepage looks broken to a recruiter. Add LinkedIn by filling in
   * the href below; entries without one are not rendered.
   */
  socials: [
    { label: "GitHub", href: "https://github.com/mohammadyasin1122" },
    { label: "LinkedIn", href: "" },
  ],
};

export const stats = [
  { value: "8+", label: "Years building for iOS" },
  { value: "15+", label: "Apps shipped to the App Store" },
  { value: "5", label: "Product teams joined" },
  { value: "6", label: "Industries covered" },
];

export const services = [
  {
    index: "01",
    title: "Native iOS Development",
    body: "Swift, Objective-C and SwiftUI apps built for the long run — from a blank Xcode project to a release on the App Store.",
    items: ["Swift & SwiftUI", "Objective-C", "UIKit & Core Animation", "Core Location"],
  },
  {
    index: "02",
    title: "Architecture & Code Quality",
    body: "Codebases that stay readable after year three. I pick the pattern that fits the team, not the trend.",
    items: ["MVVM", "VIPER", "MVP & MVC", "Modular SDKs"],
  },
  {
    index: "03",
    title: "Reactive & Realtime",
    body: "Live data without the spaghetti — streams, sockets and push that keep screens in sync with the server.",
    items: ["RxSwift & RxCocoa", "Combine (iOS 13+)", "WebSocket", "SignalR"],
  },
  {
    index: "04",
    title: "CI/CD & Delivery",
    body: "Automated pipelines so every merge becomes a testable build, and every release is one click away.",
    items: ["Jenkins", "Fastlane", "Codemagic", "Firebase & Crashlytics"],
  },
];

export type Experience = {
  role: string;
  company: string;
  location: string;
  period: string;
  start: string;
  end: string;
  current?: boolean;
  blurb: string;
  tags: string[];
};

export const experience: Experience[] = [
  {
    role: "Senior iOS Developer",
    company: "Classera",
    location: "Amman, JO",
    period: "Jul 2021 — Present",
    start: "2021",
    end: "Now",
    current: true,
    blurb:
      "Building and maintaining the Classera learning platform on iOS — the flagship app plus C-Kids and the PSUT university experience, used daily by students, teachers and parents.",
    tags: ["Swift", "SwiftUI", "Combine", "CI/CD"],
  },
  {
    role: "Mid iOS Developer",
    company: "MadfooatCom (eFAWATEERcom)",
    location: "Amman, JO",
    period: "Aug 2020 — Jul 2021",
    start: "2020",
    end: "2021",
    blurb:
      "Worked on Jordan's national e-payment platform — the eFAWATEERcom app and MadfooatCom Wallet, where security, correctness and uptime are non-negotiable.",
    tags: ["Swift", "Security", "VIPER", "Payments"],
  },
  {
    role: "Junior iOS Developer",
    company: "Al-Safeer for Information Tech.",
    location: "Amman, JO",
    period: "Aug 2019 — Aug 2020",
    start: "2019",
    end: "2020",
    blurb:
      "Delivered client-facing iOS products across retail and mobility, including the Petra Ride driver and customer apps with live location tracking.",
    tags: ["Swift", "Core Location", "Realtime", "MVVM"],
  },
  {
    role: "Junior iOS Developer",
    company: "ECommerce Arabia",
    location: "Amman, JO",
    period: "Jun 2018 — Jul 2019",
    start: "2018",
    end: "2019",
    blurb:
      "First professional iOS role — shipped a family of e-commerce apps for regional retail brands, learning the App Store release cycle end to end.",
    tags: ["Objective-C", "Swift", "CocoaPods", "REST"],
  },
  {
    role: "Java Developer — Trainee",
    company: "ProgressSoft",
    location: "Amman, JO",
    period: "Jun 2017 — Oct 2017",
    start: "2017",
    end: "2017",
    blurb:
      "Training placement in enterprise fintech, working with Java services and relational databases while finishing the software engineering degree.",
    tags: ["Java", "SQL", "Enterprise"],
  },
];

export type Project = {
  name: string;
  category: string;
  blurb: string;
  tags: string[];
  /**
   * Optional real screenshot, e.g. "/projects/carrefour.png". Drop the file in
   * public/projects/ and set it here; the card falls back to a generated cover
   * when it is absent.
   */
  image?: string;
};

export const projectGroups: { category: string; caption: string; projects: Project[] }[] = [
  {
    category: "E-commerce",
    caption: "Retail apps for regional brands and marketplaces",
    projects: [
      {
        name: "Carrefour",
        category: "MAF",
        blurb:
          "Native iOS shopping experience for Majid Al Futtaim's Carrefour — catalogue, cart, checkout and order tracking at supermarket scale.",
        tags: ["Swift", "MVVM", "Payments"],
      },
      {
        name: "KAF Orders",
        category: "Ordering",
        blurb:
          "Order management app connecting merchants with their fulfilment pipeline, built around a realtime order feed.",
        tags: ["Swift", "REST", "Realtime"],
      },
      {
        name: "Cozmo",
        category: "Retail",
        blurb:
          "Fashion and lifestyle retail app with a rich product browsing experience and localized storefronts.",
        tags: ["Objective-C", "UIKit"],
      },
      {
        name: "YErabia",
        category: "Marketplace",
        blurb:
          "Multi-vendor marketplace client with search, wishlists and a checkout flow tuned for the regional market.",
        tags: ["Swift", "CocoaPods"],
      },
      {
        name: "KOKO",
        category: "Retail",
        blurb:
          "Consumer shopping app with promotions, loyalty and push-driven re-engagement campaigns.",
        tags: ["Swift", "OneSignal"],
      },
      {
        name: "C-inspire",
        category: "Retail",
        blurb:
          "Branded commerce app pairing an editorial storefront with a fast, conventional checkout.",
        tags: ["Swift", "MVC"],
      },
    ],
  },
  {
    category: "Education",
    caption: "Learning platforms for schools and universities",
    projects: [
      {
        name: "Classera",
        category: "LMS",
        blurb:
          "Flagship learning management app — classes, assignments, grades, live sessions and messaging for the whole school community.",
        tags: ["Swift", "SwiftUI", "Combine"],
      },
      {
        name: "PSUT",
        category: "University",
        blurb:
          "Dedicated iOS app for Princess Sumaya University for Technology, bringing campus services into students' pockets.",
        tags: ["Swift", "MVVM"],
      },
      {
        name: "C-Kids",
        category: "Kids LMS",
        blurb:
          "Playful, age-appropriate learning companion for younger students, with a UI designed around large touch targets.",
        tags: ["Swift", "Core Animation"],
      },
    ],
  },
  {
    category: "Travel & Mobility",
    caption: "Two-sided ride hailing",
    projects: [
      {
        name: "Petra Ride — Customer",
        category: "Ride hailing",
        blurb:
          "Rider app with live driver tracking, fare estimates and trip history powered by a realtime socket layer.",
        tags: ["Core Location", "WebSocket"],
      },
      {
        name: "Petra Ride — Driver",
        category: "Ride hailing",
        blurb:
          "Driver-side companion handling ride offers, navigation handoff and continuous background location updates.",
        tags: ["Core Location", "Background modes"],
      },
    ],
  },
  {
    category: "Finance",
    caption: "National payments infrastructure",
    projects: [
      {
        name: "eFAWATEERcom",
        category: "Bill payment",
        blurb:
          "Jordan's national bill payment app — biller directory, secure payment flows and receipts, held to banking-grade standards.",
        tags: ["Swift", "VIPER", "Security"],
      },
      {
        name: "MadfooatCom Wallet",
        category: "Wallet",
        blurb:
          "Digital wallet with top-ups, transfers and transaction history, built on the same secure payment rails.",
        tags: ["Swift", "RxSwift"],
      },
    ],
  },
  {
    category: "Personal & Open Source",
    caption: "Things I build to stay sharp",
    projects: [
      {
        name: "Simple Spotify",
        category: "Side project",
        blurb:
          "A Spotify client clone exploring the Web API, audio playback and a fully SwiftUI-driven interface.",
        tags: ["SwiftUI", "Combine"],
      },
      {
        name: "M-Fashion",
        category: "Side project",
        blurb:
          "Concept commerce app used as a playground for layout, animation and architecture experiments.",
        tags: ["Swift", "MVVM"],
      },
      {
        name: "ColorAnimator SDK",
        category: "Open source SDK",
        blurb:
          "A small distributable SDK that animates UIView color transitions with a one-line API.",
        tags: ["SDK", "Core Animation"],
      },
    ],
  },
];

export const skillGroups = [
  {
    title: "Languages & UI",
    skills: ["Swift", "Objective-C", "SwiftUI", "UIKit", "TypeScript", "Java", "HTML & CSS"],
  },
  {
    title: "Architecture",
    skills: ["MVVM", "VIPER", "MVP", "MVC", "Modular SDKs", "Design Patterns"],
  },
  {
    title: "Reactive & Realtime",
    skills: ["RxSwift", "RxCocoa", "Combine", "WebSocket", "SignalR"],
  },
  {
    title: "Frameworks & Libraries",
    skills: ["Core Animation", "Core Location", "Cocoa Touch", "CocoaPods", "Firebase"],
  },
  {
    title: "Delivery & Tooling",
    skills: ["Jenkins", "Fastlane", "Codemagic", "Git", "Bitbucket", "Sourcetree", "Jira", "Postman"],
  },
  {
    title: "Analytics & Monitoring",
    skills: ["Google Analytics", "OneSignal", "Fabric", "Crashlytics"],
  },
  {
    title: "Cross-platform",
    skills: ["Flutter", "Ionic", "Angular", "Java Spring"],
  },
  {
    title: "Databases",
    skills: ["SQL Server", "Oracle", "MySQL"],
  },
];

export const education = {
  degree: "B.Sc. Software Engineering",
  school: "Al-Balqa Applied University",
  location: "Salt, Jordan",
  period: "2014 — 2018",
};

export const languages = [
  { name: "Arabic", level: "Native", value: 100 },
  { name: "English", level: "Professional", value: 85 },
];

export const faqs = [
  {
    q: "What kind of work are you looking for?",
    a: "Senior iOS roles where I own architecture and delivery — product teams shipping a real app to real users. I'm open to on-site in Amman, hybrid, or fully remote positions with teams across the region and Europe.",
  },
  {
    q: "Which iOS stack do you reach for by default?",
    a: "Swift with SwiftUI for new screens, UIKit where it still wins, MVVM as the baseline architecture, and Combine for data flow. On larger codebases I've used VIPER where strict module boundaries paid off, and RxSwift on projects that predate Combine.",
  },
  {
    q: "Do you handle releases and CI/CD as well?",
    a: "Yes. I've set up pipelines with Jenkins, Fastlane and Codemagic — automated builds on merge, signed TestFlight distributions and App Store submissions, so releases stop depending on one person's laptop.",
  },
  {
    q: "Have you worked on apps at scale?",
    a: "Carrefour for Majid Al Futtaim and eFAWATEERcom — Jordan's national bill payment platform — are both high-traffic, high-stakes products. That work shaped how I think about error handling, offline states and security.",
  },
  {
    q: "Do you work with anything beyond iOS?",
    a: "I've built with Flutter and Ionic for cross-platform needs, and I have a backend and web background from Java Spring, Angular and relational databases. It makes API discussions with backend teams a lot shorter.",
  },
  {
    q: "What's the fastest way to reach you?",
    a: "Email at mohammad.yasinm21@gmail.com, or call +962 79 854 4324. I usually reply the same day.",
  },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export const marqueeItems = [
  "Swift",
  "SwiftUI",
  "Objective-C",
  "Combine",
  "RxSwift",
  "VIPER",
  "MVVM",
  "Core Animation",
  "WebSocket",
  "Fastlane",
  "Jenkins",
  "Firebase",
];
