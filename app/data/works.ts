// src/data/works.ts
export type Contribution = {
  title: string;
  description: string;
};

export type Work = {
  slug: string; // used for /work/[slug]
  title: string;
  scope: string;
  cover: string;
  year: number;
  summary?: string;
  tags: string[];
  description: string;
  role: string[];
  company: string;
  period: string;
  contributions?: Contribution[];
  
  gallery?: string[];
  linkExternal?: string;
  gitHubLink?: string;
  cloudLink?: string;
  longProject?: boolean;
};

export const SELECTED_WORK_SLUGS = ["asset-management-website", "gleam-wheels-web-app"];

export const WORKS: Work[] = [
  {
    slug: "asset-management-website",
    title: "IDEMIA Asset Management",
    cover: "/works/asset-management-website.webp",
    company: "IDEMIA",
    scope: "Web App",
    year: 2025,
    summary: "Upgraded a customized Snipe-IT application and automated staging and production deployments.",
    longProject: true,
    period: "Feb 2025 - Feb 2026",
    tags: ["Snipe-IT", "Laravel", "Livewire", "PHP", "HTML", "JavaScript", "JQuery", "Bootstrap", "Postman", "MySQL", "Bash", "Linux", "MinIO", "NGINX", "Docker", "Docker Compose", "Harbor", "Jenkins", "GitLab", "MkDocs", "Outline", "Marp", "Jira"],
    role: ["Software Engineer Intern"],
    description: "During my year at IDEMIA, I worked on an internal asset management application built on Snipe-IT. The application tracks inventory, stock movements, and audit history. My work focused on upgrading the customized application, adding regression coverage, and automating releases to staging and production.",
    contributions: [ 
      { 
        title: "Application upgrade and regression testing",
        description: "I upgraded the customized <strong>Snipe-IT</strong> application from <strong>v6.0.7</strong> to <strong>v8.1.2</strong> and resolved compatibility issues in the internal features. I integrated <strong>LDAP</strong> for authentication and <strong>MinIO</strong> for object storage, and added <strong>PHPUnit</strong> regression tests."
      },
      { 
        title: "Deployment automation",
        description: "I built <strong>Docker</strong> images for Laravel, NGINX, and MinIO and used <strong>Docker Compose</strong> to run them. I wrote a <strong>Jenkins</strong> pipeline and <strong>Bash</strong> scripts to build, test, and version images, push them to <strong>Harbor</strong>, and deploy to staging and production Linux servers."
      },
      { 
        title: "Open-source contributions",
        description: "I submitted fixes and improvements to the upstream <strong>Snipe-IT</strong> project in pull requests <a class='underline' href='https://github.com/grokability/snipe-it/pull/18257' target='_blank' rel='noopener noreferrer'>#18257</a>, <a class='underline' href='https://github.com/grokability/snipe-it/pull/18256' target='_blank' rel='noopener noreferrer'>#18256</a>, and <a class='underline' href='https://github.com/grokability/snipe-it/pull/18248' target='_blank' rel='noopener noreferrer'>#18248</a>."
      },
    ],
    gallery: ["/works/gallery/asset-management/intro-to-smartops.png", "/works/gallery/asset-management/opening.mp4", "/works/gallery/asset-management/farhan-pra.mp4"],
  },
  {
    slug: "gleam-wheels-web-app",
    title: "Gleam Wheels Web App",
    cover: "/works/gleam-wheels-web-app.webp",
    scope: "Web App",
    year: 2024,
    summary: "Led a team prototype for car-wash bookings and built the booking flow with React and Laravel.",
    period: "Nov - Dec",
    tags: ["Laravel", "PHP", "HTML", "React", "TypeScript", "Tailwind CSS", "MySQL"],
    role: ["Team lead", "Fullstack Developer"],
    description: "My team built Gleam Wheels for an entrepreneurship course. The prototype lets users find nearby car washes, check queues, and book a service. I led the team and built the booking flow from interface to database.",
    contributions: [ 
      { 
        title: "Team leadership",
        description: "I coordinated the team from concept to prototype, compared competing services, and prepared the pitch deck."
      },
      { 
        title: "Booking flow",
        description: "I implemented the booking interface with <strong>React</strong> and <strong>TypeScript</strong>, wrote the booking logic in <strong>Laravel</strong>, and connected it to <strong>MySQL</strong>."
      },
    ],
    gallery: ["/works/gallery/gleam-wheels/1.png", "/works/gallery/gleam-wheels/2.png", "/works/gallery/gleam-wheels/3.png", "/works/gallery/gleam-wheels/4.png"],
    company: "BINUS University Project",
    gitHubLink: "https://github.com/iryadifarhan/gleam_wheels",
  },
  {
    slug: "donasi-sampah-rest-api",
    title: "Garbage Donation REST API",
    cover: "/works/donasi-sampah-rest-api.webp",
    scope: "Backend REST API and Database",
    year: 2024,
    company: "Personal Project",
    period: "Aug - Sep",
    tags: ["Kotlin", "Spring Boot", "Android Studio", "Postman", "PostgreSQL", "Docker"],
    role: ["Back-end Developer"],
    description: "This project was created as a personal exploration into backend development and RESTful API design. I built a functional backend system for 'Donasi Sampah', a platform that allows users to donate recyclable waste in exchange for promos or vouchers. The system handles user data, donation records, reward redemption, and provides a scalable service architecture suitable for integration with a mobile app or web client.",
    contributions: [ 
      { 
        title: "Back-end Developing",
        description: "I developed the RESTful API using <strong>Kotlin</strong> and <strong>Spring Boot</strong>, implementing endpoints for user login, garbage donation processing, and voucher retrieving. I also designed and created the <strong>PostgreSQL</strong> database schema and tables used by the system. Additionally, packaged it into <code>.jar</code> file and build with <strong>Docker</strong> for a runnable container image."
      } 
    ],
    gitHubLink: "https://github.com/iryadifarhan/Proyek-Donasi-Sampah",
    cloudLink: "https://binusianorg-my.sharepoint.com/personal/farhan_iryadi_binus_ac_id/_layouts/15/guestaccess.aspx?share=EhE7OkI34TdIkTCcOvHGCUUB9A5Ob-xlK16BKVNpJhvztQ&e=SNDXAm",
  },
  {
    slug: "berakyat-mobile-app",
    title: "Be:Rakyat Mobile App",
    cover: "/works/berakyat-mobile-app.webp",
    scope: "Front-end Mobile App UI",
    year: 2024,
    company: "BINUS University Project",
    period: "Jun - Jul",
    tags: ["Kotlin", "XML", "Android Studio", "PostgreSQL", "Figma"],
    gallery: ["/works/gallery/berakyat/image-1.jpg", "/works/gallery/berakyat/image-2.jpg", "/works/gallery/berakyat/image-3.jpg", "/works/gallery/berakyat/image-4.jpg"],
    description: "This project was developed for my Software Engineering lecture, where my team built Be:Rakyat, a mobile application designed to support local farmers through a multi-functional platform. The app streamlines their daily workflow by providing e-commerce features for purchasing farming supplies and offering practical tools to assist with their day-to-day activities. The project is executed with software engineering principles from agile manifesto, system design to implementation.",
    contributions: [
      {
        title: "UI/UX Designing",
        description: "I contributed layout ideas, interaction flows through <strong>Figma Prototype</strong>, and functional recommendations to ensure each page aligned with user needs and the app’s intended features."
      },
      {
        title: "Front-end Mobile App Developing",
        description: "I implemented the final interface using <strong>Kotlin</strong> and <strong>XML</strong> in <strong>Android Studio</strong>, translating the UI/UX team’s prototype into a functioning app. My tasks included building <strong>mobile application</strong> and preparing the <strong>APK</strong> for distribution."
      },
      {
        title: "Database Designing",
        description: "I designed the database architecture by creating the <strong>Entity Relationship Diagram (ERD)</strong> and <strong>Data Flow Diagram (DFD)</strong>. I then implemented the database structure in <strong>PostgreSQL</strong>, producing the SQL migration dump used to support app data operations."
      }
    ],
    role: ["Front-end Developer", "UI/UX Desginer", "Database Designer"],
    gitHubLink: "https://github.com/FChang88/Be-Rakyat",
    cloudLink: "https://binusianorg-my.sharepoint.com/personal/farhan_iryadi_binus_ac_id/_layouts/15/guestaccess.aspx?share=Ejehxih6QDFKmmYDzKv5hUUBU-8GI8ZvazPk4I6nlf_ibQ&e=ME0jCs",
  },
  {
    slug: "binus-bekasi-booking-web",
    title: "BINUS @Bekasi Booking Facility Web",
    cover: "/works/binus-bekasi-booking-web.webp",
    scope: "Front-end Web UI",
    year: 2024,
    company: "BINUS University Project",
    period: "May - Jun",
    tags: ["HTML", "CSS", "JavaScript", "Figma"],
    gallery: ["/works/gallery/binus-bekasi-booking/image-1.jpeg", "/works/gallery/binus-bekasi-booking/image-2.jpeg", "/works/gallery/binus-bekasi-booking/image-3.jpeg", "/works/gallery/binus-bekasi-booking/image-4.jpeg"],
    description: "This project was developed for my Human–Computer Interaction (HCI) lecture class, where my team designed a booking platform for BINUS @Bekasi campus facilities, enabling students and staff to reserve available rooms and spaces more efficiently. The project involved applying user-centered design principles to create an intuitive, accessible, and visually coherent booking experience.",
    contributions: [
      {
        title: "Team Leading",
        description: "I initiated the project concept and led the team throughout the development cycle. My role involved coordinating tasks, gathering respondent and expert feedback, <strong>ensuring all deliverables aligned with project goals</strong>."
      },
      {
        title: "UI/UX Designing",
        description: "I designed both the <strong>low-fidelity</strong> and <strong>high-fidelity</strong> prototypes using <strong>Figma</strong>, refining layout structure, color schemes, and system identity based on the design convention of <strong>8 Golden Rules of Interface Design</strong>."
      },
      {
        title: "Front-end Web Developing",
        description: "I contributed to implementing the final interface using vanilla <strong>HTML</strong>, <strong>CSS</strong>, and <strong>JavaScript</strong>. My work included building key features such as the facility carousel, a dynamic reservation form, and a custom date-and-time picker component."
      }
    ],
    role: ["Team Lead", "UI/UX Desginer", "Front-end Developer"],
    linkExternal: "https://iryadifarhan.github.io/Project_AOL_HCI/homePage/homepage.html",
    gitHubLink: "https://github.com/iryadifarhan/Project_AOL_HCI",
    cloudLink: "https://binusianorg-my.sharepoint.com/personal/farhan_iryadi_binus_ac_id/_layouts/15/guestaccess.aspx?share=EsTduyZXir5CqtTEY0G-7oUBtGJX3_bKCm-b-egbybesFQ&e=SbIiTb",
  },
  {
    slug: "vkellogg's-web",
    title: "Vkellogg's Web",
    cover: "/works/vkelloggs-web.webp",
    scope: "Front-end Web UI",
    year: 2024,
    company: "BINUS University Project",
    period: "May - Jun",
    tags: ["HTML", "CSS", "JavaScript", "Figma"],
    gallery: ["/works/gallery/vkelloggs/image-1.jpeg", "/works/gallery/vkelloggs/image-2.jpeg", "/works/gallery/vkelloggs/image-3.jpeg", "/works/gallery/vkelloggs/image-4.jpeg"],
    description: "This project was created for my Human–Computer Interaction (HCI) lab lecture, where I redesigned the digital presence of a fictional food brand, “Vkellogg’s,” inspired by Kellogg’s. The goal was to build a user-centered interface that clearly presents the company’s values, product variety, brand history, career information, and a functional contact form. The redesign focuses on clarity, visual hierarchy, and intuitive navigation to help users easily explore the brand and its offerings.",
    contributions: [
      {
        title: "UI/UX Designing",
        description:
          "I crafted the full interface in <strong>Figma</strong> using reusable components, clear layout structure, and an interactive prototype to validate user flow and visual consistency.",
      },
      {
        title: "Front-end Web Developing",
        description:
          "I implemented the final design using vanilla <strong>HTML</strong>, <strong>CSS</strong>, and <strong>JavaScript</strong>, ensuring responsive behavior and smooth interactions, then deployed the site through GitHub Pages.",
      },
    ],
    role: ["UI/UX Desginer", "Front-end Developer"],
    linkExternal: "https://iryadifarhan.github.io/HCI_Project_Vkellog/",
    gitHubLink: "https://github.com/iryadifarhan/HCI_Project_Vkellog",
    cloudLink: "https://binusianorg-my.sharepoint.com/personal/farhan_iryadi_binus_ac_id/_layouts/15/guestaccess.aspx?share=EoHTEloh2ZNJqXMnJ2LtfeUBg-pHm-SaJ38xCiLHvJmvbA&e=woharD",
  },
];
