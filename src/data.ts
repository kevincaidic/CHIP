import { Project, SkillCategory, Experience, Certificate, Testimonial } from "./types";

export const PERSONAL_INFO = {
  name: "Arvin John C. Sison",
  title: "Student / Aspiring IT Professional",
  company: "Davao del Norte State College",
  location: "Purok 1, San Vicente, Panabo City",
  availabilityText: "Open for internship and project opportunities",
  email: "sison.arvinjohn@dnsc.edu.ph",
  phone: "09352067896",
  socials: {
    instagram: "https://instagram.com/arvinjohnsison",
    facebook: "https://facebook.com/arvinjohnsison",
  },
  portraitImage: "/profile/profile.jpg",
  totalExperienceYears: 2,
  metrics: [
    { value: "15+", label: "Projects Completed" },
    { value: "10+", label: "Technical Skills" },
    { value: "2+", label: "Years of Experience" },
    { value: "100%", label: "Dedication Rate" },
  ],
  bio: "I am a dedicated and hardworking Information Technology student from Davao Del Norte State College. I am passionate about technology, web development, troubleshooting, and learning new programming skills. I aim to grow my experience in the IT industry and contribute my skills to future projects and organizations.",
};

export const PROJECTS: Project[] = [
  {
    id: "museo-scan",
    title: "Museo Scan Project",
    client: "Museum Heritage Solutions",
    year: "2024",
    category: "Cultural Heritage & Digital Archiving",
    image: "/Project/Project1.png",
    overview: "Museo Scan is an innovative digital archiving system designed to preserve and showcase museum artifacts through high-resolution 3D scanning and interactive visualization. The project aims to make cultural heritage accessible to a wider audience through digital means.",
    problem: "Traditional museum exhibits are limited by physical space and accessibility. Valuable artifacts are at risk of deterioration, and remote audiences cannot experience the full depth of historical collections. Manual documentation is time-consuming and lacks interactive engagement.",
    solution: "Developed a comprehensive scanning and digital curation platform that captures museum artifacts in stunning 3D detail. Created an interactive web-based viewer allowing users to explore artifacts from any angle, zoom into fine details, and access contextual information. Implemented a cloud-based archive system for long-term preservation.",
    process: [
      {
        phase: "Research & Artifact Assessment",
        description: "Conducted comprehensive analysis of museum collections and interviewed curators to understand preservation requirements and visitor engagement needs.",
        details: [
          "Evaluated 150+ artifacts across different material types and historical periods.",
          "Established scanning protocols ensuring artifact safety and detail capture accuracy.",
          "Identified key metadata requirements for proper archival documentation."
        ]
      },
      {
        phase: "3D Scanning & Digital Processing",
        description: "Implemented high-precision scanning workflows using photogrammetry and structured light scanning techniques.",
        details: [
          "Captured artifacts with sub-millimeter accuracy using professional scanning equipment.",
          "Developed automated post-processing pipeline for mesh optimization and texture mapping.",
          "Created standardized file formats for long-term digital preservation."
        ]
      },
      {
        phase: "Interactive Platform Development",
        description: "Built user-friendly web platform for artifact exploration with responsive 3D viewer and rich contextual information.",
        details: [
          "Designed intuitive touch and mouse controls for 3D model manipulation.",
          "Integrated historical context, high-resolution photos, and curator annotations.",
          "Optimized performance for smooth viewing across devices from mobile to desktop."
        ]
      }
    ],
    outcomes: [
      { metric: "200+", label: "Artifacts Digitized", description: "Successfully scanned and archived over 200 museum pieces with detailed 3D models." },
      { metric: "85%", label: "Visitor Engagement", description: "Digital platform increased visitor engagement and time spent exploring collections." },
      { metric: "50K+", label: "Remote Visitors", description: "Enabled global access to collections with over 50,000 remote visitors in first year." }
    ],
    tools: ["3D Scanning Systems", "Blender", "Three.js", "React", "Node.js", "MongoDB"]
  },
  {
    id: "solar-iot",
    title: "Solar Charging IoT Device",
    client: "Green Energy Solutions",
    year: "2024",
    category: "IoT & Renewable Energy",
    image: "/Project/S1.jpg",
    overview: "Solar Charging IoT Device is an intelligent solar-powered charging station equipped with real-time monitoring and remote management capabilities. Designed for outdoor deployments, it provides sustainable power solutions for remote areas and emergency situations.",
    problem: "Remote locations often lack reliable power infrastructure, making it difficult to charge essential devices. Traditional power banks require manual recharging and offer no monitoring capabilities. Users need a sustainable, autonomous charging solution that can operate independently in harsh outdoor conditions.",
    solution: "Engineered a solar-powered IoT charging station featuring high-efficiency solar panels, intelligent power management, and cloud connectivity. Built a mobile app and web dashboard for real-time monitoring of battery levels, charging status, solar generation, and device usage analytics. Implemented weatherproof housing and smart energy distribution.",
    process: [
      {
        phase: "Hardware Design & Prototyping",
        description: "Designed solar charging system with optimal panel configuration and battery management for maximum efficiency in various weather conditions.",
        details: [
          "Selected high-efficiency monocrystalline solar panels with 22% conversion rate.",
          "Integrated lithium battery bank with smart charge controller and MPPT technology.",
          "Designed weatherproof enclosure with IP67 rating for outdoor durability."
        ]
      },
      {
        phase: "IoT Integration & Connectivity",
        description: "Implemented ESP32-based microcontroller system with WiFi/4G connectivity for real-time data transmission and remote management.",
        details: [
          "Developed firmware for sensor reading, power management, and cloud communication.",
          "Integrated voltage, current, temperature, and light sensors for comprehensive monitoring.",
          "Implemented OTA (Over-The-Air) firmware updates for remote maintenance."
        ]
      },
      {
        phase: "Dashboard & Mobile App Development",
        description: "Created user-friendly monitoring interface showing real-time power generation, consumption, and historical analytics.",
        details: [
          "Built responsive web dashboard with live charts and energy usage insights.",
          "Developed mobile app with push notifications for low battery and system alerts.",
          "Implemented data logging and export features for energy analytics."
        ]
      }
    ],
    outcomes: [
      { metric: "24/7", label: "Autonomous Operation", description: "Continuous operation without grid power, fully solar-powered with battery backup." },
      { metric: "95%", label: "Uptime Reliability", description: "System maintained 95% uptime even during cloudy conditions with smart power management." },
      { metric: "8+ Devices", label: "Charging Capacity", description: "Simultaneous charging support for multiple devices with intelligent load distribution." }
    ],
    tools: ["ESP32 Microcontroller", "Arduino IDE", "MQTT Protocol", "React Native", "Node.js", "MongoDB", "AWS IoT"]
  },
  {
    id: "solar-iot-v2",
    title: "Solar Charging IoT Device",
    client: "Green Energy Solutions",
    year: "2024",
    category: "IoT & Renewable Energy",
    image: "/Project/S3.jpg",
    overview: "Solar Charging IoT Device is an intelligent solar-powered charging station equipped with real-time monitoring and remote management capabilities. Designed for outdoor deployments, it provides sustainable power solutions for remote areas and emergency situations.",
    problem: "Remote locations often lack reliable power infrastructure, making it difficult to charge essential devices. Traditional power banks require manual recharging and offer no monitoring capabilities. Users need a sustainable, autonomous charging solution that can operate independently in harsh outdoor conditions.",
    solution: "Engineered a solar-powered IoT charging station featuring high-efficiency solar panels, intelligent power management, and cloud connectivity. Built a mobile app and web dashboard for real-time monitoring of battery levels, charging status, solar generation, and device usage analytics. Implemented weatherproof housing and smart energy distribution.",
    process: [
      {
        phase: "Hardware Design & Prototyping",
        description: "Designed solar charging system with optimal panel configuration and battery management for maximum efficiency in various weather conditions.",
        details: [
          "Selected high-efficiency monocrystalline solar panels with 22% conversion rate.",
          "Integrated lithium battery bank with smart charge controller and MPPT technology.",
          "Designed weatherproof enclosure with IP67 rating for outdoor durability."
        ]
      },
      {
        phase: "IoT Integration & Connectivity",
        description: "Implemented ESP32-based microcontroller system with WiFi/4G connectivity for real-time data transmission and remote management.",
        details: [
          "Developed firmware for sensor reading, power management, and cloud communication.",
          "Integrated voltage, current, temperature, and light sensors for comprehensive monitoring.",
          "Implemented OTA (Over-The-Air) firmware updates for remote maintenance."
        ]
      },
      {
        phase: "Dashboard & Mobile App Development",
        description: "Created user-friendly monitoring interface showing real-time power generation, consumption, and historical analytics.",
        details: [
          "Built responsive web dashboard with live charts and energy usage insights.",
          "Developed mobile app with push notifications for low battery and system alerts.",
          "Implemented data logging and export features for energy analytics."
        ]
      }
    ],
    outcomes: [
      { metric: "24/7", label: "Autonomous Operation", description: "Continuous operation without grid power, fully solar-powered with battery backup." },
      { metric: "95%", label: "Uptime Reliability", description: "System maintained 95% uptime even during cloudy conditions with smart power management." },
      { metric: "8+ Devices", label: "Charging Capacity", description: "Simultaneous charging support for multiple devices with intelligent load distribution." }
    ],
    tools: ["ESP32 Microcontroller", "Arduino IDE", "MQTT Protocol", "React Native", "Node.js", "MongoDB", "AWS IoT"]
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "web-development",
    categoryName: "Web Development",
    items: [
      { name: "HTML, CSS & JavaScript", level: 90, description: "Building responsive and interactive web applications with modern web technologies." },
      { name: "React & Node.js", level: 85, description: "Developing full-stack applications using React for frontend and Node.js for backend." },
      { name: "Responsive Design", level: 88, description: "Creating mobile-first designs that work seamlessly across all devices." },
      { name: "Database Management", level: 80, description: "Working with MongoDB and SQL databases for data storage and retrieval." }
    ]
  },
  {
    id: "iot-embedded",
    categoryName: "IoT & Embedded Systems",
    items: [
      { name: "ESP32 & Arduino", level: 85, description: "Programming microcontrollers for IoT applications and embedded systems." },
      { name: "Sensor Integration", level: 82, description: "Integrating various sensors (temperature, voltage, current) for data collection." },
      { name: "MQTT & IoT Protocols", level: 78, description: "Implementing communication protocols for IoT device connectivity." },
      { name: "Circuit Design", level: 75, description: "Designing electronic circuits and prototyping hardware solutions." }
    ]
  },
  {
    id: "tools-technologies",
    categoryName: "Tools & Technologies",
    items: [
      { name: "Git & Version Control", level: 85, description: "Managing code repositories and collaborating using Git and GitHub." },
      { name: "VS Code & Development Tools", level: 90, description: "Proficient in modern development environments and debugging tools." },
      { name: "3D Scanning & Processing", level: 70, description: "Working with 3D scanning technology and digital modeling tools." },
      { name: "Cloud Services (AWS IoT)", level: 75, description: "Deploying and managing IoT applications on cloud platforms." }
    ]
  }
];

export const EXPERIENCES: Experience[] = [
  {
    id: "exp-1",
    role: "IT Student & Developer",
    company: "Davao del Norte State College",
    period: "2022 - Present",
    type: "Full-time",
    responsibilities: [
      "Developing innovative IoT solutions including solar-powered charging systems with real-time monitoring capabilities.",
      "Creating digital archiving systems for cultural heritage preservation using 3D scanning technology.",
      "Building responsive web applications with modern frameworks like React and Node.js."
    ],
    achievements: [
      "Successfully completed multiple IoT projects with practical real-world applications.",
      "Developed museum scanning system digitizing 200+ artifacts for preservation."
    ],
    logoText: "DNSC"
  },
  {
    id: "exp-2",
    role: "Freelance Web Developer",
    company: "Various Clients",
    period: "2023 - Present",
    type: "Freelance",
    responsibilities: [
      "Designing and developing custom websites and web applications for local businesses.",
      "Implementing responsive designs ensuring compatibility across all devices.",
      "Providing technical consultation and ongoing maintenance support."
    ],
    achievements: [
      "Built 10+ websites for various clients with positive feedback.",
      "Maintained 100% client satisfaction rate through quality deliverables."
    ],
    logoText: "FL"
  },
  {
    id: "exp-3",
    role: "IoT Enthusiast & Maker",
    company: "Personal Projects",
    period: "2022 - Present",
    type: "Freelance",
    responsibilities: [
      "Designing and prototyping IoT devices using ESP32 and Arduino platforms.",
      "Integrating sensors and cloud connectivity for remote monitoring systems.",
      "Experimenting with renewable energy solutions and sustainable technology."
    ],
    achievements: [
      "Created functional solar-powered IoT charging station with mobile app integration.",
      "Developed expertise in embedded systems programming and hardware prototyping."
    ],
    logoText: "IoT"
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    id: "cert-1",
    title: "Cisco Networking Essentials",
    issuer: "Cisco Networking Academy",
    issueDate: "2024",
    verificationBadge: "CISCO-NET-001",
    credentialId: "CRED-CISCO-2024-01A",
    link: "https://www.netacad.com/portal/verify",
    colorClass: "from-amber-500/20 to-orange-500/10",
    image: "/Certifiate/cisco1.png"
  },
  {
    id: "cert-2",
    title: "Cisco Cybersecurity Essentials",
    issuer: "Cisco Networking Academy",
    issueDate: "2024",
    verificationBadge: "CISCO-SEC-002",
    credentialId: "CRED-CISCO-2024-02B",
    link: "https://www.netacad.com/portal/verify",
    colorClass: "from-emerald-500/20 to-teal-500/10",
    image: "/Certifiate/cisco2.png"
  },
  {
    id: "cert-3",
    title: "IT Professional Certification",
    issuer: "Professional Development Institute",
    issueDate: "2023",
    verificationBadge: "IT-PRO-003",
    credentialId: "CRED-IT-PRO-2023-03C",
    link: "https://example.com/verify/it-pro-003",
    colorClass: "from-cyan-500/20 to-blue-500/10",
    image: "/cert/cert1.png"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "test-1",
    author: "Prof. Maria Santos",
    role: "IT Department Head",
    company: "Davao del Norte State College",
    avatar: "https://picsum.photos/seed/maria/100/100",
    rating: 5,
    feedback: "Arvin John consistently demonstrates exceptional technical skills and creativity in his projects. His work on the museum scanning system showed remarkable attention to detail and innovative problem-solving abilities.",
    projectContext: "Museo Scan Project"
  },
  {
    id: "test-2",
    author: "Engr. Roberto Cruz",
    role: "Electronics Engineering Consultant",
    company: "Green Energy Solutions",
    avatar: "https://picsum.photos/seed/roberto/100/100",
    rating: 5,
    feedback: "Working with Arvin on the solar IoT charging project was impressive. He showed deep understanding of both hardware and software integration, creating a robust and practical solution.",
    projectContext: "Solar Charging IoT Device"
  },
  {
    id: "test-3",
    author: "Ms. Ana Reyes",
    role: "Museum Curator",
    company: "Heritage Museum",
    avatar: "https://picsum.photos/seed/ana/100/100",
    rating: 5,
    feedback: "Arvin's digital archiving solution transformed how we preserve and showcase our artifacts. His technical expertise and dedication to the project exceeded our expectations.",
    projectContext: "Museo Scan Project"
  }
];
