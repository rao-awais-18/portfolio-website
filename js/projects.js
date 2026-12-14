// ======================================================
// PROJECT OBJECT STRUCTURE
// ======================================================
//
// id                  -> Unique project ID
// slug                -> Future SEO-friendly URL
// title               -> Project title
// category            -> Project category
// shortDescription    -> Homepage card description
// detailedDescription -> Project details page description
// thumbnail           -> Project card image
// screenshots         -> Project gallery images
// technologies        -> Tech stack (Array)
// features            -> Project features (Array)
// github              -> GitHub repository
// liveDemo            -> Live project link
// badges              -> Featured, Live, In Progress etc.
// showOnHome          -> Show on homepage or not
// year                -> Project completion year
//
// ======================================================

// const projects = [
//   {
//     id: 4,

//     slug: "smart-study-companion", // Future SEO URL

//     title: "Smart Study Companion",

//     category: "Flutter Application",

//     shortDescription:
//       "Modern and cross plateform educational app, which can manage all your study tasks and assist you with its unique AI feature.",

//     overviewHeading: "Your Online Study Manager",

//     detailedDescription:
//       "A professional portfolio website built with HTML, CSS and JavaScript. The project follows reusable components, dynamic rendering, responsive layouts and clean architecture.",

//     thumbnail: "images/projects/project1/thumbnail.jpeg",

//     screenshots: [
//       "images/projects/project1/p1-img1.jpg",
//       "images/projects/project1/p1-img1.jpg",
//       "images/projects/project1/p1-img2.jpg",
//     ],

//     technologies: [
//       {
//         name: "HTML5",
//         role: "Structure",
//         icon: "fa-brands fa-html5",
//         className: "html5-tech",
//       },
//       {
//         name: "CSS3",
//         role: "Styling",
//         icon: "fa-brands fa-css3-alt",
//         className: "css3-tech",
//       },
//       {
//         name: "JavaScript",
//         role: "Logic",
//         icon: "fa-brands fa-js",
//         className: "javascript-tech",
//       },
//       {
//         name: "Local Storage",
//         role: "Browser API",
//         icon: "fa-solid fa-database",
//         className: "localstorage-tech",
//       },
//     ],

//     features: [
//       {
//         title: "CRUD Operations",
//         description:
//           "Create, edit, update and delete tasks with a smooth workflow.",
//         icon: "fa-solid fa-pen-to-square",
//       },

//       {
//         title: "Task Categories",
//         description:
//           "Organize tasks into different categories for better management.",
//         icon: "fa-solid fa-folder-tree",
//       },

//       {
//         title: "Priority Levels",
//         description:
//           "Assign priorities to focus on the most important tasks first.",
//         icon: "fa-solid fa-flag",
//       },

//       {
//         title: "Local Storage",
//         description:
//           "Automatically saves tasks in the browser without a database.",
//         icon: "fa-solid fa-database",
//       },

//       {
//         title: "Search Tasks",
//         description: "Quickly find tasks using instant search functionality.",
//         icon: "fa-solid fa-magnifying-glass",
//       },

//       {
//         title: "Responsive UI",
//         description:
//           "Works smoothly across desktop, tablet and mobile devices.",
//         icon: "fa-solid fa-mobile-screen-button",
//       },
//     ],

//     github: "https://github.com/rao-awais-18/personal-portfolio", // temporary placeholder, replace with your own repo link

//     liveDemo: "https://rao-awais-18.github.io/personal-portfolio/", // temporary placeholder, replace with your own live demo link

//     // resources can be used to add additional links like case studies, Figma designs, etc. You can add as many resources as you want. Each resource should have a title, url and icon (Font Awesome icon class)
//     resources: [
//       {
//         title: "Case Study",

//         url: "#",

//         icon: "fa-solid fa-file-lines",
//       },

//       {
//         title: "Figma Design",

//         url: "#",

//         icon: "fa-brands fa-figma",
//       },
//     ],

//     badges: ["Featured", "In Progress"],

//     showOnHome: true,

//     // PROJECT INFORMATION ARRAY(OBJECT BASED)
//     projectInformation: [
//       {
//         label: "Year",
//         value: "2025",
//         icon: "fa-regular fa-calendar",
//       },

//       {
//         label: "Duration",
//         value: "3 Weeks",
//         icon: "fa-regular fa-clock",
//       },

//       {
//         label: "Status",
//         value: "In Progress",
//         icon: "fa-solid fa-circle-check",
//       },

//       {
//         label: "Role",
//         value: "Frontend Developer",
//         icon: "fa-solid fa-user",
//       },

//       {
//         label: "Client",
//         value: "Personal Project",
//         icon: "fa-solid fa-building",
//       },

//       {
//         label: "Platform",
//         value: "Web",
//         icon: "fa-solid fa-desktop",
//       },

//       {
//         label: "Version",
//         value: "1.0",
//         icon: "fa-solid fa-code-branch",
//       },

//       {
//         label: "Last Updated",
//         value: "July 2026",
//         icon: "fa-solid fa-rotate",
//       },
//     ],
//   },

//   {
//     id: 1,

//     slug: "personal-portfolio", // Future SEO URL

//     title: "Personal Portfolio",

//     category: "Frontend Development",

//     shortDescription:
//       "Modern responsive portfolio website with dynamic project and skill management.",

//     overviewHeading: "Designing My Digital Identity",

//     detailedDescription:
//       "A professional portfolio website built with HTML, CSS and JavaScript. The project follows reusable components, dynamic rendering, responsive layouts and clean architecture.",

//     thumbnail: "images/projects/project1/placeholder.avif",

//     screenshots: [
//       "images/projects/project1/p1-img1.jpg",
//       "images/projects/project1/p1-img1.jpg",
//       "images/projects/project1/p1-img2.jpg",
//     ],

//     technologies: [
//       {
//         name: "HTML5",
//         role: "Structure",
//         icon: "fa-brands fa-html5",
//         className: "html5-tech",
//       },
//       {
//         name: "CSS3",
//         role: "Styling",
//         icon: "fa-brands fa-css3-alt",
//         className: "css3-tech",
//       },
//       {
//         name: "JavaScript",
//         role: "Logic",
//         icon: "fa-brands fa-js",
//         className: "javascript-tech",
//       },
//       {
//         name: "Local Storage",
//         role: "Browser API",
//         icon: "fa-solid fa-database",
//         className: "localstorage-tech",
//       },
//     ],

//     features: [
//       {
//         title: "CRUD Operations",
//         description:
//           "Create, edit, update and delete tasks with a smooth workflow.",
//         icon: "fa-solid fa-pen-to-square",
//       },

//       {
//         title: "Task Categories",
//         description:
//           "Organize tasks into different categories for better management.",
//         icon: "fa-solid fa-folder-tree",
//       },

//       {
//         title: "Priority Levels",
//         description:
//           "Assign priorities to focus on the most important tasks first.",
//         icon: "fa-solid fa-flag",
//       },

//       {
//         title: "Local Storage",
//         description:
//           "Automatically saves tasks in the browser without a database.",
//         icon: "fa-solid fa-database",
//       },

//       {
//         title: "Search Tasks",
//         description: "Quickly find tasks using instant search functionality.",
//         icon: "fa-solid fa-magnifying-glass",
//       },

//       {
//         title: "Responsive UI",
//         description:
//           "Works smoothly across desktop, tablet and mobile devices.",
//         icon: "fa-solid fa-mobile-screen-button",
//       },
//     ],

//     github: "https://github.com/rao-awais-18/personal-portfolio", // temporary placeholder, replace with your own repo link

//     liveDemo: "https://rao-awais-18.github.io/personal-portfolio/", // temporary placeholder, replace with your own live demo link

//     // resources can be used to add additional links like case studies, Figma designs, etc. You can add as many resources as you want. Each resource should have a title, url and icon (Font Awesome icon class)
//     resources: [
//       {
//         title: "Case Study",

//         url: "#",

//         icon: "fa-solid fa-file-lines",
//       },

//       {
//         title: "Figma Design",

//         url: "#",

//         icon: "fa-brands fa-figma",
//       },
//     ],

//     badges: ["Featured", "In Progress"],

//     showOnHome: true,

//     // PROJECT INFORMATION ARRAY(OBJECT BASED)
//     projectInformation: [
//       {
//         label: "Year",
//         value: "2025",
//         icon: "fa-regular fa-calendar",
//       },

//       {
//         label: "Duration",
//         value: "3 Weeks",
//         icon: "fa-regular fa-clock",
//       },

//       {
//         label: "Status",
//         value: "In Progress",
//         icon: "fa-solid fa-circle-check",
//       },

//       {
//         label: "Role",
//         value: "Frontend Developer",
//         icon: "fa-solid fa-user",
//       },

//       {
//         label: "Client",
//         value: "Personal Project",
//         icon: "fa-solid fa-building",
//       },

//       {
//         label: "Platform",
//         value: "Web",
//         icon: "fa-solid fa-desktop",
//       },

//       {
//         label: "Version",
//         value: "1.0",
//         icon: "fa-solid fa-code-branch",
//       },

//       {
//         label: "Last Updated",
//         value: "July 2026",
//         icon: "fa-solid fa-rotate",
//       },
//     ],
//   },

//   {
//     id: 2,

//     slug: "ngo-management-system",

//     title: "NGO Management System",

//     category: "Full Stack Development",

//     shortDescription:
//       "Complete NGO management system with member registration and donation tracking.",

//     overviewHeading: "Digitalizing NGOs Management",

//     detailedDescription:
//       "A complete management system for NGOs including member management, donations, reports, authentication and dashboard.",

//     thumbnail: "images/projects/project1/placeholder.avif",

//     screenshots: [
//       "images/projects/project2/p2i-img1.png",
//       "images/projects/project2/p2i-img2.png",
//       "images/projects/project2/p2i-img3.png",
//     ],

//     technologies: [
//       {
//         name: "HTML5",
//         role: "Structure",
//         icon: "fa-brands fa-html5",
//         className: "html5-tech",
//       },
//       {
//         name: "CSS3",
//         role: "Styling",
//         icon: "fa-brands fa-css3-alt",
//         className: "css3-tech",
//       },
//       {
//         name: "JavaScript",
//         role: "Logic",
//         icon: "fa-brands fa-js",
//         className: "javascript-tech",
//       },
//       {
//         name: "Local Storage",
//         role: "Browser API",
//         icon: "fa-solid fa-database",
//         className: "localstorage-tech",
//       },
//     ],

//     features: [
//       {
//         title: "CRUD Operations",
//         description:
//           "Create, edit, update and delete tasks with a smooth workflow.",
//         icon: "fa-solid fa-pen-to-square",
//       },

//       {
//         title: "Task Categories",
//         description:
//           "Organize tasks into different categories for better management.",
//         icon: "fa-solid fa-folder-tree",
//       },

//       {
//         title: "Priority Levels",
//         description:
//           "Assign priorities to focus on the most important tasks first.",
//         icon: "fa-solid fa-flag",
//       },

//       {
//         title: "Local Storage",
//         description:
//           "Automatically saves tasks in the browser without a database.",
//         icon: "fa-solid fa-database",
//       },

//       {
//         title: "Search Tasks",
//         description: "Quickly find tasks using instant search functionality.",
//         icon: "fa-solid fa-magnifying-glass",
//       },

//       {
//         title: "Responsive UI",
//         description:
//           "Works smoothly across desktop, tablet and mobile devices.",
//         icon: "fa-solid fa-mobile-screen-button",
//       },
//     ],

//     github: "#",

//     liveDemo: "#",

//     badges: ["Featured"],

//     showOnHome: true,

//     projectInformation: [
//       {
//         label: "Year",
//         value: "2025",
//         icon: "fa-regular fa-calendar",
//       },

//       {
//         label: "Duration",
//         value: "3 Weeks",
//         icon: "fa-regular fa-clock",
//       },

//       {
//         label: "Status",
//         value: "In Progress",
//         icon: "fa-solid fa-circle-check",
//       },

//       {
//         label: "Role",
//         value: "Frontend Developer",
//         icon: "fa-solid fa-user",
//       },

//       {
//         label: "Client",
//         value: "Personal Project",
//         icon: "fa-solid fa-building",
//       },

//       {
//         label: "Platform",
//         value: "Web",
//         icon: "fa-solid fa-desktop",
//       },

//       {
//         label: "Version",
//         value: "1.0",
//         icon: "fa-solid fa-code-branch",
//       },

//       {
//         label: "Last Updated",
//         value: "July 2026",
//         icon: "fa-solid fa-rotate",
//       },
//     ],
//   },

//   {
//     id: 3,

//     slug: "task-manager-app",

//     title: "Task Manager App",

//     category: "JavaScript Application",

//     shortDescription:
//       "Task management application with local storage and productivity features.",

//     overviewHeading: "Designing Your Online Task Management",

//     detailedDescription:
//       "A JavaScript-based task manager allowing users to organize daily work using categories, priorities, deadlines and local storage.",

//     thumbnail: "images/projects/project1/placeholder.avif",

//     screenshots: [
//       "images/projects/project3/p3-img1.png",
//       "images/projects/project3/p3-img1.png",
//       "images/projects/project3/p3-img1.png",
//     ],

//     technologies: [
//       {
//         name: "HTML5",
//         role: "Structure",
//         icon: "fa-brands fa-html5",
//         className: "html5-tech",
//       },
//       {
//         name: "CSS3",
//         role: "Styling",
//         icon: "fa-brands fa-css3-alt",
//         className: "css3-tech",
//       },
//       {
//         name: "JavaScript",
//         role: "Logic",
//         icon: "fa-brands fa-js",
//         className: "javascript-tech",
//       },
//       {
//         name: "Local Storage",
//         role: "Browser API",
//         icon: "fa-solid fa-database",
//         className: "localstorage-tech",
//       },
//     ],

//     features: [
//       {
//         title: "CRUD Operations",
//         description:
//           "Create, edit, update and delete tasks with a smooth workflow.",
//         icon: "fa-solid fa-pen-to-square",
//       },

//       {
//         title: "Task Categories",
//         description:
//           "Organize tasks into different categories for better management.",
//         icon: "fa-solid fa-folder-tree",
//       },

//       {
//         title: "Priority Levels",
//         description:
//           "Assign priorities to focus on the most important tasks first.",
//         icon: "fa-solid fa-flag",
//       },

//       {
//         title: "Local Storage",
//         description:
//           "Automatically saves tasks in the browser without a database.",
//         icon: "fa-solid fa-database",
//       },

//       {
//         title: "Search Tasks",
//         description: "Quickly find tasks using instant search functionality.",
//         icon: "fa-solid fa-magnifying-glass",
//       },

//       {
//         title: "Responsive UI",
//         description:
//           "Works smoothly across desktop, tablet and mobile devices.",
//         icon: "fa-solid fa-mobile-screen-button",
//       },
//     ],

//     github: "#",

//     liveDemo: "#",

//     badges: ["Coming Soon"],

//     showOnHome: true,

//     projectInformation: [
//       {
//         label: "Year",
//         value: "2025",
//         icon: "fa-regular fa-calendar",
//       },

//       {
//         label: "Duration",
//         value: "3 Weeks",
//         icon: "fa-regular fa-clock",
//       },

//       {
//         label: "Status",
//         value: "In Progress",
//         icon: "fa-solid fa-circle-check",
//       },

//       {
//         label: "Role",
//         value: "Frontend Developer",
//         icon: "fa-solid fa-user",
//       },

//       {
//         label: "Client",
//         value: "Personal Project",
//         icon: "fa-solid fa-building",
//       },

//       {
//         label: "Platform",
//         value: "Web",
//         icon: "fa-solid fa-desktop",
//       },

//       {
//         label: "Version",
//         value: "1.0",
//         icon: "fa-solid fa-code-branch",
//       },

//       {
//         label: "Last Updated",
//         value: "July 2026",
//         icon: "fa-solid fa-rotate",
//       },
//     ],
//   },

//   // more objects here!
// ];

const projects = [

  {
    id: 2,
    slug: "hafiz-buildcrop-store",
    title: "Hafiz BuildCrop E-Commerce",
    category: "MERN Full Stack",
    shortDescription:
      "Multi-tenant commercial e-commerce platform for building materials and agricultural pesticides with Redis caching.",
    overviewHeading: "Scalable Commerce for Construction & Agriculture",
    detailedDescription:
      "A production-ready MERN stack e-commerce solution tailored for physical building materials and pesticides retail. Engineered with a reusable multi-tenant architecture, Upstash Redis caching for sub-100ms catalog reads, server-side pagination, and an administrative CRUD dashboard.",
    thumbnail: "images/projects/hafiz-buildcrop/hafiz-buildcrop-thumbnail.webp",
    screenshots: [
      "images/projects/hafiz-buildcrop/hfz-bldcrp-img1.webp",
      "images/projects/hafiz-buildcrop/hfz-bldcrp-img2.webp",
      "images/projects/hafiz-buildcrop/hfz-bldcrp-img3.webp",
      "images/projects/hafiz-buildcrop/hfz-bldcrp-img4.webp",
      "images/projects/hafiz-buildcrop/hfz-bldcrp-img5.webp",
      "images/projects/hafiz-buildcrop/hfz-bldcrp-img6.webp",
      "images/projects/hafiz-buildcrop/hafiz-buildcrop-admin.webp",
      "images/projects/hafiz-buildcrop/hafiz-buildcrop-admin2.webp",

    ],
    technologies: [
      {
        name: "MongoDB Atlas",
        role: "Cloud Database",
        icon: "fa-solid fa-leaf",
        className: "mongodb-tech",
      },
      {
        name: "Express & Node.js",
        role: "REST API",
        icon: "fa-brands fa-node-js",
        className: "node-tech",
      },
      {
        name: "React",
        role: "Frontend SPA",
        icon: "fa-brands fa-react",
        className: "react-tech",
      },
      {
        name: "Upstash Redis",
        role: "In-Memory Cache",
        icon: "fa-solid fa-bolt",
        className: "redis-tech",
      },
    ],
    features: [
      {
        title: "Upstash Redis Caching",
        description:
          "Caches frequent product queries and category filters to reduce database load and accelerate page loads.",
        icon: "fa-solid fa-gauge-high",
      },
      {
        title: "Admin Inventory CRUD",
        description:
          "Full dashboard to add, update, price, and categorize construction supplies and agricultural products.",
        icon: "fa-solid fa-boxes-stacked",
      },
      {
        title: "Direct Checkout Flow",
        description:
          "Streamlined order placement designed for rapid bulk and retail purchasing without unnecessary friction.",
        icon: "fa-solid fa-cart-shopping",
      },
      {
        title: "Server-Side Pagination",
        description:
          "Efficiently handles large product catalogs with indexed search, filtering, and paginated API responses.",
        icon: "fa-solid fa-list-ol",
      },
      {
        title: "Reusable Core Template",
        description:
          "Modular configuration allows instant white-label deployment for different local retail businesses.",
        icon: "fa-solid fa-layer-group",
      },
      {
        title: "Mobile-First Storefront",
        description:
          "Optimized down to 385px viewports so local contractors and farmers can order effortlessly on smartphones.",
        icon: "fa-solid fa-mobile-screen-button",
      },
    ],
    github: "https://github.com/rao-awais-18/buildcrop-store",
    liveDemo: "https://buildcrop-store.vercel.app/",
    resources: [
      {
        title: "Architecture Docs",
        url: "#",
        icon: "fa-solid fa-file-lines",
      },
    ],
    badges: ["Featured", "Production Ready"],
    showOnHome: true,
    projectInformation: [
      {
        label: "Year",
        value: "2026",
        icon: "fa-regular fa-calendar",
      },
      {
        label: "Duration",
        value: "6 Weeks",
        icon: "fa-regular fa-clock",
      },
      {
        label: "Status",
        value: "Completed",
        icon: "fa-solid fa-circle-check",
      },
      {
        label: "Role",
        value: "Full Stack Developer",
        icon: "fa-solid fa-user",
      },
      {
        label: "Client",
        value: "Hafiz BuildCrop",
        icon: "fa-solid fa-building",
      },
      {
        label: "Platform",
        value: "Web Application",
        icon: "fa-solid fa-desktop",
      },
      {
        label: "Version",
        value: "2.0",
        icon: "fa-solid fa-code-branch",
      },
      {
        label: "Last Updated",
        value: "November 2026",
        icon: "fa-solid fa-rotate",
      },
    ],
  },

  {
    id: 3,
    slug: "smart-study-companion",
    title: "Smart Study Companion",
    category: "Flutter Mobile App",
    shortDescription:
      "Cross-platform mobile study planner and AI-assisted learning companion built for university and high-school students.",
    overviewHeading: "Structured Learning & Smart Task Management",
    detailedDescription:
      "A cross-platform mobile application built with Flutter and Dart to help students organize coursework, track exam schedules, and break down complex topics using integrated AI study assistance.",
    thumbnail: "images/projects/smart-study-companion/smart-study-thumbnail.webp",
    screenshots: [
      "images/projects/smart-study-companion/gallery-img1.webp",
      "images/projects/smart-study-companion/gallery-img2.webp",
      "images/projects/smart-study-companion/gallery-img3.webp",
      "images/projects/smart-study-companion/gallery-img4.webp",
      "images/projects/smart-study-companion/gallery-img5.webp",
      "images/projects/smart-study-companion/gallery-img6.webp",
    ],
    technologies: [
      {
        name: "Flutter",
        role: "Cross-Platform UI",
        icon: "fa-solid fa-mobile",
        className: "flutter-tech",
      },
      {
        name: "Dart",
        role: "App Logic",
        icon: "fa-solid fa-code",
        className: "dart-tech",
      },
      {
        name: "Firebase / SQLite",
        role: "Data Sync",
        icon: "fa-solid fa-database",
        className: "firebase-tech",
      },
      {
        name: "Gemini AI API",
        role: "Study Assistant",
        icon: "fa-solid fa-wand-magic-sparkles",
        className: "ai-tech",
      },
    ],
    features: [
      {
        title: "AI Concept Explainer",
        description:
          "Generates simplified summaries, memory formulas, and practice questions from student study notes.",
        icon: "fa-solid fa-brain",
      },
      {
        title: "Subject-Wise Planner",
        description:
          "Organizes assignments, lab deadlines, and revision blocks by semester and course subject.",
        icon: "fa-solid fa-book-open",
      },
      {
        title: "Focus & Pomodoro Timer",
        description:
          "Built-in study session timers with break tracking to maintain deep focus during exam prep.",
        icon: "fa-solid fa-stopwatch",
      },
      {
        title: "Offline-First Storage",
        description:
          "Caches schedules and notes locally so students can access study plans without active internet.",
        icon: "fa-solid fa-cloud-arrow-down",
      },
      {
        title: "Progress Analytics",
        description:
          "Visualizes completed syllabus milestones and daily study consistency streaks.",
        icon: "fa-solid fa-chart-line",
      },
      {
        title: "Clean Material UI",
        description:
          "Distraction-free, minimal interface with dark mode support for late-night study sessions.",
        icon: "fa-solid fa-palette",
      },
    ],
    github: "https://github.com/rao-awais-18/smart-study-companion",
    liveDemo: "https://smart-study-companion-pink.vercel.app",
    resources: [
      {
        title: "UI/UX Case Study",
        url: "#",
        icon: "fa-brands fa-figma",
      },
    ],
    badges: ["Featured", "Mobile"],
    showOnHome: true,
    projectInformation: [
      {
        label: "Year",
        value: "2026",
        icon: "fa-regular fa-calendar",
      },
      {
        label: "Duration",
        value: "4 Weeks",
        icon: "fa-regular fa-clock",
      },
      {
        label: "Status",
        value: "Completed",
        icon: "fa-solid fa-circle-check",
      },
      {
        label: "Role",
        value: "Flutter Developer",
        icon: "fa-solid fa-user",
      },
      {
        label: "Client",
        value: "Personal Project",
        icon: "fa-solid fa-building",
      },
      {
        label: "Platform",
        value: "Android & iOS",
        icon: "fa-solid fa-mobile-screen",
      },
      {
        label: "Version",
        value: "1.0",
        icon: "fa-solid fa-code-branch",
      },
      {
        label: "Last Updated",
        value: "August 2026",
        icon: "fa-solid fa-rotate",
      },
    ],
  },

  {
    id: 4,
    slug: "ngo-management-system",
    title: "NGO Management System",
    category: "PHP & Laravel Full Stack",
    shortDescription:
      "End-to-end organizational platform for managing volunteers, donor records, welfare campaigns, and financial transparency.",
    overviewHeading: "Digitalizing Welfare & Donor Operations",
    detailedDescription:
      "A comprehensive web-based ERP tailored for non-governmental organizations. Built with PHP, Laravel, and MySQL to centralize volunteer registration, track incoming donations, manage relief campaigns, and generate audit-ready financial reports.",
    thumbnail: "images/projects/ngo/thumbnail.avif",
    screenshots: [
      "images/projects/ngo/p2i-img1.png",
      "images/projects/ngo/p2i-img2.png",
      "images/projects/ngo/p2i-img3.png",
    ],
    technologies: [
      {
        name: "PHP & Laravel",
        role: "Backend MVC",
        icon: "fa-brands fa-laravel",
        className: "laravel-tech",
      },
      {
        name: "MySQL",
        role: "Relational DB",
        icon: "fa-solid fa-database",
        className: "mysql-tech",
      },
      {
        name: "Bootstrap 5",
        role: "Responsive UI",
        icon: "fa-brands fa-bootstrap",
        className: "bootstrap-tech",
      },
      {
        name: "JavaScript / jQuery",
        role: "Dynamic DOM",
        icon: "fa-brands fa-js",
        className: "javascript-tech",
      },
    ],
    features: [
      {
        title: "Donation & Fund Tracking",
        description:
          "Logs donor contributions, generates automated receipts, and maps funds to specific welfare drives.",
        icon: "fa-solid fa-hand-holding-heart",
      },
      {
        title: "Volunteer Directory",
        description:
          "Manages member onboarding, skill tagging, regional assignments, and attendance logs.",
        icon: "fa-solid fa-users-gear",
      },
      {
        title: "Role-Based Access Control",
        description:
          "Separates permissions across Super Admins, Accountants, and Field Coordinators.",
        icon: "fa-solid fa-user-lock",
      },
      {
        title: "Campaign Management",
        description:
          "Tracks fundraising targets, beneficiary distributions, and live campaign progress.",
        icon: "fa-solid fa-bullhorn",
      },
      {
        title: "Audit & PDF Reports",
        description:
          "Exports monthly financial summaries and member activity reports for stakeholder transparency.",
        icon: "fa-solid fa-file-invoice-dollar",
      },
      {
        title: "Analytics Dashboard",
        description:
          "Provides real-time KPIs on total funds raised, active drives, and beneficiary outreach.",
        icon: "fa-solid fa-chart-pie",
      },
    ],
    github: "https://github.com/rao-awais-18/ngo-management-system",
    liveDemo: "#",
    badges: ["Full Stack"],
    showOnHome: true,
    projectInformation: [
      {
        label: "Year",
        value: "2026",
        icon: "fa-regular fa-calendar",
      },
      {
        label: "Duration",
        value: "5 Weeks",
        icon: "fa-regular fa-clock",
      },
      {
        label: "Status",
        value: "Completed",
        icon: "fa-solid fa-circle-check",
      },
      {
        label: "Role",
        value: "Full Stack Developer",
        icon: "fa-solid fa-user",
      },
      {
        label: "Client",
        value: "Academic / Welfare",
        icon: "fa-solid fa-building",
      },
      {
        label: "Platform",
        value: "Web",
        icon: "fa-solid fa-desktop",
      },
      {
        label: "Version",
        value: "1.0",
        icon: "fa-solid fa-code-branch",
      },
      {
        label: "Last Updated",
        value: "July 2026",
        icon: "fa-solid fa-rotate",
      },
    ],
  },

  {
    id: 5,
    slug: "personal-portfolio",
    title: "Personal Developer Portfolio",
    category: "Frontend Development",
    shortDescription:
      "Data-driven developer portfolio engineered with dynamic DOM rendering, modular project schemas, and minimalist typography.",
    overviewHeading: "Designing My Digital Identity",
    detailedDescription:
      "A high-performance personal portfolio built with vanilla HTML5, CSS3, and modular JavaScript. Instead of static hardcoded pages, projects, skills, and case studies render dynamically from structured data objects with responsive layouts tailored from 385px mobile screens to wide desktops.",
    thumbnail: "images/projects/portfolio-website/portfolio-website-thumbnail.webp",
    screenshots: [
      "images/projects/portfolio-website/portfolio-img1.webp",
      "images/projects/portfolio-website/portfolio-img2.webp",
      "images/projects/portfolio-website/portfolio-img3.webp",
      "images/projects/portfolio-website/portfolio-img4.webp",
      "images/projects/portfolio-website/portfolio-img5.webp",
      "images/projects/portfolio-website/portfolio-img6.webp"
    ],
    technologies: [
      {
        name: "HTML5",
        role: "Semantic Markup",
        icon: "fa-brands fa-html5",
        className: "html5-tech",
      },
      {
        name: "CSS3",
        role: "Custom Grid & Flex",
        icon: "fa-brands fa-css3-alt",
        className: "css3-tech",
      },
      {
        name: "JavaScript (ES6+)",
        role: "Dynamic Rendering",
        icon: "fa-brands fa-js",
        className: "javascript-tech",
      },
      {
        name: "Font Awesome",
        role: "Iconography",
        icon: "fa-solid fa-icons",
        className: "icons-tech",
      },
    ],
    features: [
      {
        title: "Data-Driven Project Engine",
        description:
          "Populates project cards, detail modals, and tech badges dynamically from a centralized JavaScript object.",
        icon: "fa-solid fa-code",
      },
      {
        title: "Category & Stack Filtering",
        description:
          "Allows recruiters and clients to filter projects instantly by domain and technology stack.",
        icon: "fa-solid fa-filter",
      },
      {
        title: "Minimalist Typography",
        description:
          "Clean visual hierarchy inspired by modern design systems with zero clutter or heavy animation bloat.",
        icon: "fa-solid fa-font",
      },
      {
        title: "SEO-Ready Slug Routing",
        description:
          "Structured project slugs and metadata prepared for clean deep-linking and search indexing.",
        icon: "fa-solid fa-link",
      },
      {
        title: "Zero-Dependency Speed",
        description:
          "Built without heavy frontend frameworks for instant load times and high Lighthouse scores.",
        icon: "fa-solid fa-bolt",
      },
      {
        title: "Responsive Breakpoints",
        description:
          "Tested across compact mobile devices, tablets, and desktop monitors for consistent alignment.",
        icon: "fa-solid fa-mobile-screen-button",
      },
    ],
    github: "https://github.com/rao-awais-18/personal-portfolio",
    liveDemo: "https://rao-awais-18.github.io/personal-portfolio/",
    resources: [
      {
        title: "Case Study",
        url: "#",
        icon: "fa-solid fa-file-lines",
      },
      {
        title: "Figma Design",
        url: "#",
        icon: "fa-brands fa-figma",
      },
    ],
    badges: ["Live"],
    showOnHome: false,
    projectInformation: [
      {
        label: "Year",
        value: "2026",
        icon: "fa-regular fa-calendar",
      },
      {
        label: "Duration",
        value: "3 Weeks",
        icon: "fa-regular fa-clock",
      },
      {
        label: "Status",
        value: "Live & Maintained",
        icon: "fa-solid fa-circle-check",
      },
      {
        label: "Role",
        value: "Frontend Developer",
        icon: "fa-solid fa-user",
      },
      {
        label: "Client",
        value: "Personal Brand",
        icon: "fa-solid fa-building",
      },
      {
        label: "Platform",
        value: "Web",
        icon: "fa-solid fa-desktop",
      },
      {
        label: "Version",
        value: "1.2",
        icon: "fa-solid fa-code-branch",
      },
      {
        label: "Last Updated",
        value: "December 2026",
        icon: "fa-solid fa-rotate",
      },
    ],
  },

  {
    id: 6,
    slug: "task-manager-app",
    title: "Task Manager App",
    category: "JavaScript Application",
    shortDescription:
      "Lightweight browser-based productivity manager with priority tagging, instant search, and persistent local storage.",
    overviewHeading: "Streamlined Daily Task Execution",
    detailedDescription:
      "A clean JavaScript productivity application designed for rapid daily planning. Supports full CRUD workflows, priority filtering, category grouping, and automatic state persistence via the browser's Local Storage API.",
    thumbnail: "images/projects/project3/thumbnail.avif",
    screenshots: [
      "images/projects/project3/p3-img1.png",
      "images/projects/project3/p3-img2.png",
      "images/projects/project3/p3-img3.png",
    ],
    technologies: [
      {
        name: "HTML5",
        role: "Structure",
        icon: "fa-brands fa-html5",
        className: "html5-tech",
      },
      {
        name: "CSS3",
        role: "Styling",
        icon: "fa-brands fa-css3-alt",
        className: "css3-tech",
      },
      {
        name: "JavaScript",
        role: "State & Logic",
        icon: "fa-brands fa-js",
        className: "javascript-tech",
      },
      {
        name: "Local Storage",
        role: "Client Persistence",
        icon: "fa-solid fa-database",
        className: "localstorage-tech",
      },
    ],
    features: [
      {
        title: "CRUD Operations",
        description:
          "Create, edit, complete, and delete tasks with immediate DOM updates.",
        icon: "fa-solid fa-pen-to-square",
      },
      {
        title: "Task Categories",
        description:
          "Group work, study, and personal items into separate filterable lists.",
        icon: "fa-solid fa-folder-tree",
      },
      {
        title: "Priority Levels",
        description:
          "Tag high, medium, and low urgency tasks to focus on critical deadlines first.",
        icon: "fa-solid fa-flag",
      },
      {
        title: "Local Storage Sync",
        description:
          "Automatically serializes and restores tasks across browser sessions without a backend.",
        icon: "fa-solid fa-database",
      },
      {
        title: "Instant Live Search",
        description:
          "Filters tasks in real time by keyword as you type.",
        icon: "fa-solid fa-magnifying-glass",
      },
      {
        title: "Responsive UI",
        description:
          "Adapts cleanly across desktop, tablet, and smartphone screens.",
        icon: "fa-solid fa-mobile-screen-button",
      },
    ],
    github: "https://github.com/rao-awais-18/task-manager-app",
    liveDemo: "#",
    badges: ["Utility"],
    showOnHome: false,
    projectInformation: [
      {
        label: "Year",
        value: "2025",
        icon: "fa-regular fa-calendar",
      },
      {
        label: "Duration",
        value: "2 Weeks",
        icon: "fa-regular fa-clock",
      },
      {
        label: "Status",
        value: "Completed",
        icon: "fa-solid fa-circle-check",
      },
      {
        label: "Role",
        value: "Frontend Developer",
        icon: "fa-solid fa-user",
      },
      {
        label: "Client",
        value: "Personal Project",
        icon: "fa-solid fa-building",
      },
      {
        label: "Platform",
        value: "Web",
        icon: "fa-solid fa-desktop",
      },
      {
        label: "Version",
        value: "1.0",
        icon: "fa-solid fa-code-branch",
      },
      {
        label: "Last Updated",
        value: "December 2025",
        icon: "fa-solid fa-rotate",
      },
    ],
  },
];

// FOR SEO
// function generateProjectsStructuredData() {
//   const existingSchema = document.getElementById("projects-structured-data");

//   if (existingSchema) {
//     existingSchema.remove();
//   }

//   const itemListElement = projects.map((project, index) => ({
//     "@type": "ListItem",
//     position: index + 1,
//     name: project.title,
//     url: `project-details.html?slug=${encodeURIComponent(project.slug)}`,
//   }));

//   const script = document.createElement("script");

//   script.id = "projects-structured-data";
//   script.type = "application/ld+json";

//   script.textContent = JSON.stringify({
//     "@context": "https://schema.org",
//     "@type": "ItemList",
//     name: "Rao Awais Projects",
//     description:
//       "Projects built by Rao Awais, including web applications, websites and mobile development projects.",
//     itemListElement: itemListElement,
//   });

//   document.head.appendChild(script);
// }
