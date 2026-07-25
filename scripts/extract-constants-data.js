// Extract constants data without image imports
const fs = require("fs");
const path = require("path");

// Extract the actual data from constants.ts
const constantsData = {
  projects: [
    {
      title: "WisePelican (Mavric)",
      description:
        "Innovative platform for creating customizable real estate postcards with a focus on performance and seamless user experience.",
      longDescription:
        "WisePelican is a cutting-edge platform designed for real estate professionals to create, customize, and distribute high-quality marketing postcards. Built with AngularJS for a dynamic frontend and Node.js for a scalable backend, the platform integrates MongoDB to manage large datasets efficiently. Users can design postcards using ChiliFX for advanced template customization, ensuring brand consistency. The platform emphasizes performance, with optimized rendering for quick previews and seamless editing. Monetization is streamlined via Stripe for secure payment processing and FreshBooks for automated invoicing and accounting. PostHog provides robust analytics, enabling users to track engagement and refine campaigns. Ideal for realtors and agencies, WisePelican simplifies marketing workflows while delivering measurable ROI through data-driven insights.",
      category: ["Frontend", "Backend", "Full Stack"],
      techStack: [
        "AngularJS",
        "Node.js",
        "MongoDB",
        "Stripe",
        "FreshBooks",
        "PostHog",
        "ChiliFX",
        "AWS",
        "AWS Cognito",
        "AWS S3",
        "AWS Lambda",
        "AWS CloudFormation",
        "AWS CloudFront",
        "OpenAI",
        "OpenAI Agents SDK",
      ],
      year: 2024,
      demoUrl: "https://wisepelican.com/",
      githubUrl: "#",
    },
    {
      title: "Linus Analytics (Mavric)",
      description:
        "A multi-tenant cloud-based system for metal scrap collection integrates IoT weighing machines to capture real-time weight data, generate receipts, and manage transactions securely. Tenants can access analytics, manage customers, and process payments through a scalable, cloud- based platform.",
      longDescription:
        "Linus Analytics revolutionizes metal scrap management with a multi-tenant cloud platform that integrates AWS IoT-enabled weighing machines for real-time data capture. Built on Next.js for a responsive frontend and Node.js for backend logic, the system uses PostgreSQL to handle transactional data and customer records securely. Tenants can generate digital receipts, monitor collection trends, and process payments through AWS Cognito-secured dashboards. Material UI ensures an intuitive interface, while AWS services (EC2, S3, Lambda) guarantee scalability and uptime. The platform offers granular analytics for waste reduction and operational efficiency, making it indispensable for recyclers and industrial clients.",
      category: ["Backend", "Full Stack", "Frontend"],
      techStack: [
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "AWS",
        "AWS Cognito",
        "AWS IoT",
      ],
      year: 2023,
      demoUrl: "https://linusanalytics.com/",
      githubUrl: "#",
    },
    {
      title: "Table Cloth (Devigital Systems)",
      description:
        "SaaS platform to help investors capture and report the impact of their investments. The application empowers Private Equity world to measure and manage ESG at scale, quickly and accurately.",
      longDescription:
        "Table Cloth is a SaaS solution empowering private equity firms to measure and report Environmental, Social, and Governance (ESG) metrics. The React.js frontend delivers a dashboard-driven experience, while Node.js and PostgreSQL handle complex data aggregation and reporting. Material UI components enable drag-and-drop customization of KPIs and compliance frameworks. Hosted on AWS, the platform ensures GDPR-compliant data storage and role-based access controls. Investors leverage Table Cloth to automate ESG audits, visualize impact metrics, and align with global sustainability standards, streamlining stakeholder communication.",
      category: ["Frontend", "Backend", "Full Stack"],
      techStack: [
        "React",
        "Node.js",
        "PostgreSQL",
        "AWS",
        "Material UI",
        "Stripe",
        "NestJS",
        "Next.js",
      ],
      year: 2022,
      demoUrl: "https://about.tablecloth.io/",
      githubUrl: "#",
    },
    {
      title: "Ecommerce Store",
      description:
        "Dynamic ecommerce website featuring Next.js 13, Sanity CMS, React-Redux, and secure Stripe payment integration.",
      longDescription:
        "A modern e-commerce platform built with Next.js 13 for server-side rendering and Sanity CMS for headless content management. The frontend uses Tailwind CSS for a sleek, mobile-first design, while React-Redux manages cart and user states. Stripe integration ensures PCI-compliant checkout flows, and PostgreSQL stores product catalogs and order histories. Features include dynamic product filtering, wishlists, and real-time inventory updates. Ideal for small businesses, this store balances aesthetics with functionality, offering a scalable foundation for online retail.",
      category: ["Frontend", "Full Stack"],
      techStack: ["Next.js", "React", "Tailwind CSS", "Stripe", "PostgreSQL"],
      year: 2023,
      demoUrl: "https://ecommernce-store.vercel.app/",
      githubUrl: "https://github.com/hammad3912/ecommernce-store",
    },
    {
      title: "Multimodal AI Design Agent Team",
      description:
        "UI/UX analysis system using multiple Gemini-powered AI agents.",
      longDescription:
        "Deploys specialized AI agents for visual design evaluation, user experience scoring, and competitor benchmarking. Integrates with Figma/Sketch plugins for direct design analysis. Generates comprehensive reports with actionable improvement suggestions.",
      category: ["AI", "Frontend"],
      techStack: ["Gemini Multimodal", "Figma API", "Streamlit"],
      year: 2024,
      demoUrl:
        "https://hammad-ul-hasan-design-agent-n9hbhalkq7zyqxxgbakgnv.streamlit.app/",
      githubUrl:
        "https://github.com/hammad3912/Agentic-AI/tree/main/multimodal_design_agent_team",
    },
    {
      title: "AI Image Generator",
      description:
        "Dynamic image generation tool powered by OpenAI API, offering efficient and creative content creation features.",
      longDescription:
        "Leveraging OpenAI's DALL-E API, this tool generates high-quality images from text prompts using Next.js 13 and Server Actions for efficient API calls. Tailwind CSS creates a minimalist interface, allowing users to download or share creations seamlessly. Rate-limiting and caching optimize cost and performance. Use cases range from marketing content to artistic inspiration, showcasing the potential of AI in creative industries.",
      category: ["AI", "Frontend"],
      techStack: ["Next.js", "OpenAI API", "Tailwind CSS", "Server Actions"],
      year: 2023,
      demoUrl: "https://open-ai-image-generation-rho.vercel.app/",
      githubUrl: "https://github.com/hammad3912/open-ai-image-generation",
    },
    {
      title: "2FA Authentication",
      description: "2FA Authentication with NextAuth and monogodb database.",
      longDescription:
        "A secure authentication system implementing two-factor authentication (2FA) via NextAuth.js and MongoDB. The Next.js frontend integrates Shadcn UI components for a polished user experience, while Resend handles email/SMS OTP delivery. Backend logic enforces session management and role-based access, with Vercel ensuring zero-downtime deployment. This project demonstrates modern security practices, including encryption for sensitive data and rate-limiting to prevent brute-force attacks. Ideal for applications requiring heightened user verification.",
      category: ["Backend", "Full Stack", "Frontend"],
      techStack: ["Next.js", "Node.js", "MongoDB", "Shadcn", "Resend"],
      year: 2024,
      demoUrl: "https://mern-auths-2-fa.vercel.app/",
      githubUrl: "https://github.com/hammad3912/mern-auths-2FA",
    },
    {
      title: "AI Financial Assistant",
      description:
        "Advanced financial assistant using AI for insights, PDF analysis, and interactive financial management.",
      longDescription:
        "A Streamlit-powered web app that uses OpenAI's Assistants API to analyze financial documents, generate reports, and answer queries. Features include PDF text extraction, trend forecasting, and interactive chat. Deployed on Streamlit Cloud, it's tailored for finance professionals seeking AI-driven insights without coding.",
      category: ["AI", "Backend"],
      techStack: ["Streamlit", "OpenAI API", "Assistants API"],
      year: 2024,
      demoUrl: "https://aifinancial-panaverse.streamlit.app/",
      githubUrl:
        "https://github.com/hammad3912/Gen-AI-Projects/tree/main/AI-Financial-Analyst",
    },
    {
      title: "Panaverse DAO",
      description:
        "Comprehensive website for the Panaverse community, showcasing courses and community-related information.",
      longDescription:
        "A community hub for blockchain and Web3 education, built with Next.js 13 and Chakra UI. The site features course listings, event calendars, and resource libraries. ISR (Incremental Static Regeneration) ensures fast loading, while Markdown-powered blogs keep content dynamic.",
      category: ["Frontend", "Open Source"],
      techStack: ["Next.js", "Chakra UI"],
      year: 2022,
      demoUrl: "https://panaverse-website.vercel.app/",
      githubUrl: "https://github.com/hammad3912/panaverse-website",
    },
    {
      title: "MetaVerse",
      description:
        "Informative website for Metaverse enthusiasts, offering resources and insights about virtual environments.",
      longDescription:
        "A promotional website for metaverse enthusiasts, combining Next.js 13 and Tailwind CSS for responsive design. Interactive sections explain VR/AR concepts, supported by parallax scrolling and embedded demos. Optimized for SEO to attract developers and investors.",
      category: ["Frontend"],
      techStack: ["Next.js", "Tailwind CSS"],
      year: 2022,
      demoUrl: "https://metaverse-website-mu.vercel.app/",
      githubUrl: "https://github.com/hammad3912/metaverse-website",
    },
    {
      title: "Advent TMC",
      description:
        "Complete business website designed for a professional consulting firm based in Dubai.",
      longDescription:
        "A corporate WordPress site for a Dubai-based consultancy, featuring custom PHP plugins for client portals and MySQL-driven project case studies. The design emphasizes trust and expertise, with multilingual support and GDPR-compliant contact forms.",
      category: ["Frontend", "Backend"],
      techStack: ["WordPress", "PHP", "MySQL"],
      year: 2023,
      demoUrl: "https://adventmc.com/",
      githubUrl: "#",
    },
    {
      title: "Car Rent",
      description:
        "Platform to easily rent a car or list your car for renting with secure transactions and user-friendly design.",
      longDescription:
        "A Next.js car rental marketplace with PostgreSQL for inventory management and Tailwind CSS for UI. Users filter cars by price, fuel type, or location, while owners list vehicles via authenticated dashboards. NextAuth secures transactions, and ISR ensures real-time availability updates.",
      category: ["Frontend", "Full Stack"],
      techStack: ["Next.js", "PostgreSQL", "Tailwind CSS"],
      year: 2023,
      demoUrl: "https://cars-showcase-hammad-ul-hasan.vercel.app/",
      githubUrl: "#",
    },
    {
      title: "Sanity Portfolio",
      description:
        "Dynamic portfolio website built with React and Sanity Studio for personalized content management.",
      longDescription:
        "A portfolio CMS powered by Sanity Studio, allowing content updates via a headless backend. React.js renders projects dynamically, with Tailwind animations enhancing interactivity. Features include SEO-friendly metadata and dark mode.",
      category: ["Frontend"],
      techStack: ["React", "Sanity", "Tailwind CSS"],
      year: 2023,
      demoUrl: "https://project-professional-portfolio-hammad.vercel.app/",
      githubUrl: "#",
    },
    {
      title: "Notion Project With Admin Side",
      description:
        "API integration project with admin-side functionality using React and Notion API.",
      longDescription:
        "A React admin dashboard integrating Notion API to manage content databases. Chakra UI provides a clean interface for CRUD operations, while Next.js handles ISG (Incremental Static Generation) for public pages. Ideal for teams using Notion as a headless CMS.",
      category: ["Full Stack"],
      techStack: ["React", "Chakra UI", "Notion API"],
      year: 2020,
      demoUrl: "",
      githubUrl: "#",
    },
    {
      title: "Gemini Invoice Q&A Chatbot",
      description:
        "Intelligent application leveraging Google Generative AI to analyze invoice images and answer user questions about their content.",
      longDescription:
        "The Gemini Invoice Q&A Chatbot uses Google's Gemini AI to process uploaded invoice images and provide real-time insights. It features optical character recognition (OCR) for text extraction, natural language processing for query understanding, and a Streamlit-based UI for seamless interaction. The system validates invoice structures and offers contextual answers about amounts, dates, and vendor details.",
      category: ["AI", "Backend", "Open Source"],
      techStack: [
        "Google Generative AI (Gemini)",
        "Streamlit",
        "Python",
        "OCR",
      ],
      year: 2024,
      demoUrl: "https://invoice-tracker-app-hammad.streamlit.app/",
      githubUrl:
        "https://github.com/hammad3912/Agentic-AI/tree/main/Invoice-Extractor-APP",
    },
    {
      title: "AI Health & Fitness Planner Agent",
      description:
        "Personalized health/fitness agent generating dietary and workout plans using Agno AI framework.",
      longDescription:
        "This AI agent combines user biometrics (age/weight/height) with activity levels and dietary preferences to create customized fitness plans. Integrates nutritional databases and exercise libraries via Agno's AI framework, with dynamic plan adjustments based on user progress tracking.",
      category: ["AI", "Open Source"],
      techStack: ["Agno AI", "Python", "Nutrition API", "Workout DB"],
      year: 2024,
      demoUrl: "https://ai-health-fitness-hammad.streamlit.app/",
      githubUrl:
        "https://github.com/hammad3912/Agentic-AI/tree/main/ai_health_fitness_agent",
    },
    {
      title: "AI Real Estate Agent",
      description:
        "Automated property search & analysis agent using Firecrawl and Gemini AI.",
      longDescription:
        "Combines Firecrawl's web scraping capabilities with Gemini AI to analyze real estate markets. Features include multi-platform property aggregation, location-based price trend analysis, investment ROI predictions, and automated alerting for new listings matching user criteria.",
      category: ["AI", "Full Stack", "Open Source"],
      techStack: ["Firecrawl", "Gemini AI", "Streamlit", "Real Estate APIs"],
      year: 2024,
      demoUrl: "https://ai-real-estate-agent-hammad.streamlit.app/",
      githubUrl:
        "https://github.com/hammad3912/Agentic-AI/tree/main/ai_real_estate_agent",
    },
    {
      title: "Gemini LLM QA Chatbot",
      description:
        "Conversational AI chatbot with session history using Gemini LLM.",
      longDescription:
        "Implements Google's Gemini large language model for contextual conversations. Maintains session-specific chat histories, supports multi-turn dialogues, and includes sentiment analysis for response personalization. Built with Streamlit for web deployment.",
      category: ["AI", "Frontend"],
      techStack: ["Gemini LLM", "Streamlit", "Session Management"],
      year: 2024,
      demoUrl: "https://chatapp-gemini-hammad.streamlit.app/",
      githubUrl:
        "https://github.com/hammad3912/Agentic-AI/tree/main/chatAPP",
    },
    {
      title: "Chat with Multiple PDFs using RAG & Gemini",
      description:
        "Document analysis tool combining RAG architecture with Gemini LLM.",
      longDescription:
        "Implements retrieval-augmented generation (RAG) with FAISS vector storage for efficient PDF processing. Supports multi-document cross-referencing, citation generation, and semantic search. Features include document clustering and automatic summarization of uploaded PDF collections.",
      category: ["AI", "Backend"],
      techStack: ["RAG", "FAISS", "Gemini LLM", "LangChain"],
      year: 2024,
      demoUrl: "https://pdfchat-app-rag-hammad.streamlit.app/",
      githubUrl:
        "https://github.com/hammad3912/Agentic-AI/tree/main/pdfChat-App",
    },
  ],
  experiences: [
    {
      title: "Full Stack Engineer",
      company_name: "Mavric",
      date: "October 2024 - Present",
      points: [
        "Designed and deployed Agentic AI systems for autonomous decision-making and task execution, leveraging AWS infrastructure for scalable AI workloads.",
        "Managed AWS infrastructure including EC2, S3, Lambda, and CloudFormation, ensuring high availability and cost optimization for production environments.",
        "Develop & maintain dynamic, responsive web apps prioritizing user experience & client requirements.",
        "Architected and optimized front-end user interfaces with React/Next.js, boosting performance by 30% and enhancing user engagement.",
        "Developed robust Node.js back-end APIs, handling data modeling and ensuring secure integration with third-party services.",
        "Resolved IoT-related issues that reduced processing times by 40%, collaborating closely with hardware teams to ensure data accuracy and reliability.",
        "Implemented essential cloud integration (AWS for file storage, email notifications, etc.) in collaboration with a DevOps team, gaining moderate experience in production deployments.",
        "Designed and deployed Agentic AI systems for autonomous decision-making and task execution, leveraging AWS infrastructure for scalable AI workloads.",
        "Managed AWS infrastructure including EC2, S3, Lambda, and CloudFormation, ensuring high availability and cost optimization for production environments.",
        "Led agile ceremonies (stand-ups, sprint planning), coordinating across teams to deliver features on schedule and improve cross-functional collaboration.",
        "Mentored junior developers, improving team efficiency and reducing onboarding time by 40%.",
      ],
    },
    {
      title: "Learning Support Mentor",
      company_name: "PIAIC",
      date: "February 2023 - Present",
      points: [
        "Delivered comprehensive instruction on the latest web technologies, Generative AI, and Agent AI solutions, ensuring students gain both theoretical knowledge and practical, hands-on skills.",
        "Led engaging, hands-on training sessions that encouraged active learning, real-world problem-solving, and Agent AI scenario exploration.",
        "Guided students through practical implementations, addressing inquiries and fostering a collaborative learning environment that integrates Agent AI use cases.",
        "Supported learners in tackling complex concepts and challenges in Agent AI, bridging theoretical foundations with real-world applications.",
        "Contributed to continuously updating and enhancing course materials, aligning content with rapidly evolving trends in web development, Generative AI, and Agent AI.",
      ],
    },
    {
      title: "Software Engineer",
      company_name: "Devigital Systems",
      date: "February 2021 - October 2024",
      points: [
        "Engineered a B2B SaaS platform (React/Node.js/PostgreSQL) handling 200K+ monthly transactions,optimizing database indexing to reduce query times by 45%.",
        "Enhanced Node.js back-end services to support scalable API endpoints, improving response times by ~25% and streamlining data flow for critical business operations.",
        "Integrated basic AWS offerings (EC2, Cognito) ,third-party APIs (Stripe, HubSpot) for payment processing and CRM, improving user retention by 20% through seamless UX flows.",
        "Conducted code reviews and mentored junior developers on best practices in JavaScript/TypeScript, raising overall team proficiency.",
        "Implemented TDD/BDD approaches for key features, significantly reducing bugs in production and boosting confidence in rapid iterations.",
      ],
    },
    {
      title: "React Native Developer",
      company_name: "SoftCircles",
      date: "October 2020 - February 2021",
      points: [
        "Introduced agile methodologies and development best practices to division to enhance product development.",
        "Design Mobile Application UI.",
        "Improving software functionalities and fixing bugs.",
        "Implementing optimization techniques to improve functionality and speed.",
      ],
    },
    {
      title: "Web Developer Intern",
      company_name: "Interns Spark",
      date: "August 2020 - October 2020",
      points: [
        "Contributed to front-end development efforts in a small, agile team, implementing responsive layouts and ensuring cross-browser compatibility.",
        "Resolved priority bugs to improve performance and user engagement, receiving commendations for quick turnaround times.",
      ],
    },
    {
      title: "Java Developer",
      company_name: "ILUMAS CUI",
      date: "September 2019 - August 2020",
      points: [
        "Applied knowledge of Javafx scripting to supplement Java development.",
        "Participated in requirements gathering and design development meetings.",
        "Participated in performance analysis, design, development and testing.",
      ],
    },
  ],
  technologies: [
    { name: "HTML 5" },
    { name: "CSS" },
    { name: "Javascript" },
    { name: "Typescript" },
    { name: "AWS Infra" },
    { name: "AWS Cognito" },
    { name: "Chatgpt" },
    { name: "Cloudflare" },
    { name: "Docker" },
    { name: "Firebase" },
    { name: "Github" },
    { name: "NextAuth" },
    { name: "NestJs" },
    { name: "Next Js" },
    { name: "Node Js" },
    { name: "OpenAI" },
    { name: "PostgresQL" },
    { name: "Postman" },
    { name: "Python" },
    { name: "ReactJs" },
    { name: "Redux" },
    { name: "Sanity" },
    { name: "Sanity" },
    { name: "Tailwind Css" },
    { name: "Netlify" },
    { name: "Mongodb" },
    { name: "Material UI" },
    { name: "Stripe" },
    { name: "FreshBooks" },
    { name: "PostHog" },
    { name: "ChiliFX" },
    { name: "OpenAI Agents SDK" },
    { name: "OpenAI" },
    { name: "Vercel" },
    { name: "WordPress" },
    { name: "MySQL" },
    { name: "Firebase" },
    { name: "Git" },
    { name: "Figma" },
    { name: "Chakra UI" },
    { name: "LangChain" },
    { name: "RAG" },
    { name: "FAISS" },
    { name: "Streamlit" },
    { name: "Firecrawl" },
    { name: "Gemini AI" },
    { name: "Firecrawl" },
    { name: "Python" },
    { name: "FastAPI" },
  ],
  services: [
    {
      title: "Frontend Precision",
      description:
        "Crafting responsive and intuitive user interfaces with modern frameworks and best practices. Specializing in creating seamless user experiences that drive engagement.",
    },
    {
      title: "Backend Powerhouse",
      description:
        "Designing scalable and secure server architectures. Expertise in RESTful APIs, database optimization, and microservices development.",
    },
    {
      title: "End-to-End Ownership",
      description:
        "Delivering seamless integration between frontend and backend layers, ensuring security, scalability, and maintainability.",
    },
    {
      title: "Agentic AI",
      description:
        "Specializing in autonomous AI agents for complex decision-making and dynamic task execution—crafting intelligent systems that understand, plan, and act to achieve defined goals.",
    },
  ],
  testimonials: [
    {
      quote:
        "Hammad has shown very promising results in working with a team or in an environment outside his comfort zone. Which is definitely a good thing in a senior developer. Undoubtedly a keeper",
      author: "Gerasimos Drakontaeidis Dellaportas",
      position: "Backend Engineer",
      company: "Wise Pelican",
    },
    {
      quote:
        "Hammad is very passionate and has great vision for his work. His focus keeps everything moving smoothly, and makes sure that whatever project he is working on meets the highest standards.",
      author: "Syed Junaid",
      position: "Senior Executive Software Engineer",
      company: "Upgenics International",
    },
    {
      quote:
        "Hammad is one of the best among all people I have ever met and understands complex matters. Hammad is a strong and goal-oriented team player; with every problem, there was a solution",
      author: "Muhammad Arqam",
      position: "Principal Software Engineer",
      company: "Tkxel",
    },
    {
      quote:
        "I know Hammad as a hard working and very serious team player. Hammad is a great networker, and certainly can get my full recommendation.",
      author: "Muhammad Afzaal",
      position: "Senior Software Engineer",
      company: "Tkxel",
    },
    {
      quote:
        "Hammad is a learning and working hard person. Working alone with him made me learn a few things. He thinks clear and solves the given problem accordingly. I will always recommend him as a React Native Developer.",
      author: "Arslan Mushtaq",
      position: "Technical Lead",
      company: "Amega",
    },
    {
      quote:
        "I've never met a web developer who truly cares about their clients' success like Hammad does.",
      author: "Lisa Wang",
      position: "Game Developer",
      company: "Raven Interactive",
    },
    {
      quote:
        "I had the pleasure of working with Hammad, and it’s been a great experience. He’s a very skilled developer who’s always ready to jump into new things with confidence and curiosity. What really stands out about him is his eagerness to learn more every single time—he’s constantly growing, picking up new skills, and applying them right away. Beyond his technical ability, Hammad brings a positive and collaborative energy to the team. He’s quick to adapt, never afraid of a challenge, and always focused on making the project better. Working with him has been both productive and enjoyable, and I’d recommend him to any team looking for a talented developer who’s always ready to push forward and keep improving.",
      author: "Catalin - Mihai Pop",
      position: "Full Stack Technical Lead",
      company: "",
    },
    {
      quote:
        "I worked with Jahan for little under a year. Out of the 3 teams I was overseeing at the time, his was the team that was most likely to ship features on time. Jahan was commended a numbers of time for completing relatively complex tasks much faster than expected.",
      author: "Bryan Brigden",
      position: "Senior Software Engineer",
      company: "",
    },
  ],
  awards: [
    {
      name: "Google AI Essentials",
      providerName: "Google",
      link: "https://coursera.org/verify/GBB7547JKU8X",
    },
    {
      name: "Generative AI for Everyone",
      providerName: "DeepLearning.AI",
      link: "https://www.coursera.org/account/accomplishments/verify/T2RRKXC34SUH",
    },
    {
      name: "AWS Fundamentals: Addressing Security Risk",
      providerName: "Amazon Web Services",
      link: "https://www.coursera.org/account/accomplishments/verify/N665CWVY5Z8P",
    },
    {
      name: "Industrial IoT on Google Cloud",
      providerName: "Google Cloud",
      link: "https://www.coursera.org/account/accomplishments/verify/ERNY62S8537C",
    },
    {
      name: "Essential Google Cloud Infrastructure: Foundation",
      providerName: "Google Cloud",
      link: "https://www.coursera.org/account/accomplishments/verify/EUDNUL5MLZ8R",
    },
    {
      name: "Google Cloud Fundamentals: Core Infrastructure",
      providerName: "Google Cloud",
      link: "https://www.coursera.org/account/accomplishments/verify/AWCUSJTPTQT8",
    },
    {
      name: "AWS Fundamentals: Going Cloud-Native",
      providerName: "Amazon Web Services",
      link: "https://www.coursera.org/account/accomplishments/verify/GYHXHJPMBG23",
    },
  ],
};

// Process data into the embedding format
function processData() {
  const documents = [];

  // Process projects
  constantsData.projects.forEach((project, index) => {
    documents.push({
      id: `project_${index}`,
      type: "project",
      title: project.title,
      content: project.longDescription,
      summary: project.description,
      tags: [...project.category, ...project.techStack],
      metadata: {
        year: project.year,
        category: project.category,
        technologies: project.techStack,
        url: project.demoUrl,
      },
      embedding_text: `
        Project: ${project.title}
        Description: ${project.description}
        Technologies: ${project.techStack.join(", ")}
        Category: ${project.category.join(", ")}
        Year: ${project.year}
        Long Description: ${project.longDescription}
      `,
      search_keywords: [
        project.title.toLowerCase(),
        ...project.category.map((c) => c.toLowerCase()),
        ...project.techStack.map((t) => t.toLowerCase()),
        "project",
        "work",
        "portfolio",
        "development",
        "application",
        "website",
        "app",
      ],
    });
  });

  // Process experiences
  constantsData.experiences.forEach((exp, index) => {
    documents.push({
      id: `experience_${index}`,
      type: "experience",
      title: exp.title,
      content: exp.points.join(" "),
      summary: `${exp.title} at ${exp.company_name}`,
      tags: [exp.title, exp.company_name, "experience", "work", "job"],
      metadata: {
        company: exp.company_name,
        duration: exp.date,
        position: exp.title,
      },
      embedding_text: `
        Position: ${exp.title}
        Company: ${exp.company_name}
        Duration: ${exp.date}
        Responsibilities: ${exp.points.join(" ")}
      `,
      search_keywords: [
        exp.title.toLowerCase(),
        exp.company_name.toLowerCase(),
        "experience",
        "work",
        "job",
        "employment",
        "career",
        "position",
        "role",
      ],
    });
  });

  // Process skills (grouped by category)
  const techGroups = {
    Frontend: constantsData.technologies.filter((t) =>
      [
        "React",
        "Next.js",
        "HTML",
        "CSS",
        "JavaScript",
        "TypeScript",
        "Tailwind",
      ].some((tech) => t.name.toLowerCase().includes(tech.toLowerCase()))
    ),
    Backend: constantsData.technologies.filter((t) =>
      ["Node.js", "Python", "NestJS", "Django"].some((tech) =>
        t.name.toLowerCase().includes(tech.toLowerCase())
      )
    ),
    Database: constantsData.technologies.filter((t) =>
      ["PostgreSQL", "MongoDB", "MySQL"].some((tech) =>
        t.name.toLowerCase().includes(tech.toLowerCase())
      )
    ),
    Cloud: constantsData.technologies.filter((t) =>
      [
        "AWS",
        "Google Cloud",
        "Firebase",
        "Vercel",
        "Netlify",
        "Cloudflare",
      ].some((tech) => t.name.toLowerCase().includes(tech.toLowerCase()))
    ),
    "AI/ML": constantsData.technologies.filter((t) =>
      ["OpenAI", "ChatGPT", "Gemini", "AI", "Machine Learning"].some((tech) =>
        t.name.toLowerCase().includes(tech.toLowerCase())
      )
    ),
    Tools: constantsData.technologies.filter((t) =>
      ["Docker", "Git", "Postman", "Figma"].some((tech) =>
        t.name.toLowerCase().includes(tech.toLowerCase())
      )
    ),
  };

  Object.entries(techGroups).forEach(([category, techs]) => {
    if (techs.length > 0) {
      documents.push({
        id: `skills_${category.toLowerCase()}`,
        type: "skill",
        title: `${category} Technologies`,
        content: techs.map((t) => t.name).join(", "),
        summary: `Expertise in ${category.toLowerCase()} technologies`,
        tags: [category, "skills", "technologies", "expertise"],
        metadata: {
          category: [category],
          technologies: techs.map((t) => t.name),
        },
        embedding_text: `
          ${category} Technologies: ${techs.map((t) => t.name).join(", ")}
          Category: ${category}
          Expertise Level: Advanced
        `,
        search_keywords: [
          category.toLowerCase(),
          "skills",
          "technologies",
          "expertise",
          "proficient",
          "knowledge",
          ...techs.map((t) => t.name.toLowerCase()),
        ],
      });
    }
  });

  // Process services
  constantsData.services.forEach((service, index) => {
    documents.push({
      id: `service_${index}`,
      type: "service",
      title: service.title,
      content: service.description,
      summary: service.title,
      tags: [service.title, "service", "offering", "expertise"],
      metadata: {
        category: [service.title],
      },
      embedding_text: `
        Service: ${service.title}
        Description: ${service.description}
        Expertise Area: ${service.title}
      `,
      search_keywords: [
        service.title.toLowerCase(),
        "service",
        "offering",
        "expertise",
        "specialization",
        "capability",
      ],
    });
  });

  // Process testimonials
  constantsData.testimonials.forEach((testimonial, index) => {
    documents.push({
      id: `testimonial_${index}`,
      type: "testimonial",
      title: `Testimonial from ${testimonial.author}`,
      content: testimonial.quote,
      summary: `Recommendation from ${testimonial.author}`,
      tags: ["testimonial", "recommendation", "feedback", "review"],
      metadata: {
        author: testimonial.author,
        position: testimonial.position,
        company: testimonial.company,
      },
      embedding_text: `
        Testimonial: ${testimonial.quote}
        Author: ${testimonial.author}
        Position: ${testimonial.position}
        Company: ${testimonial.company}
      `,
      search_keywords: [
        "testimonial",
        "recommendation",
        "feedback",
        "review",
        testimonial.author.toLowerCase(),
        testimonial.company.toLowerCase(),
      ],
    });
  });

  // Process awards
  constantsData.awards.forEach((award, index) => {
    documents.push({
      id: `award_${index}`,
      type: "award",
      title: award.name,
      content: `${award.name} from ${award.providerName}`,
      summary: award.name,
      tags: ["award", "certification", "achievement", "recognition"],
      metadata: {
        provider: award.providerName,
        url: award.link,
      },
      embedding_text: `
        Award: ${award.name}
        Provider: ${award.providerName}
        Link: ${award.link}
      `,
      search_keywords: [
        "award",
        "certification",
        "achievement",
        "recognition",
        award.name.toLowerCase(),
        award.providerName.toLowerCase(),
      ],
    });
  });

  // Add profile
  documents.push({
    id: "profile_main",
    type: "profile",
    title: "Hammad ul Hasan - Senior Software Engineer",
    content: `
      Hammad ul Hasan is a Senior Software Engineer and Full Stack Developer with extensive experience in modern web technologies and AI systems.
      
      Current Role: Full Stack Engineer at Mavric (October 2024 - Present)
      Previous Experience: Software Engineer at Devigital Systems, Learning Support Mentor at PIAIC
      
      Key Expertise:
      - Full Stack Development (React, Next.js, Node.js, Python)
      - Agentic AI and Generative AI systems
      - Cloud Infrastructure (AWS, Google Cloud)
      - Database Management (PostgreSQL, MongoDB)
      - IoT and Real-time Data Processing
      - Team Leadership and Mentoring
      
      Notable Projects: WisePelican (Real Estate Platform), Linus Analytics (IoT System), Various AI Agents
      
      Education: Computer Science background with focus on AI and Web Technologies
    `,
    summary:
      "Senior Software Engineer specializing in full-stack development and AI systems",
    tags: ["profile", "about", "background", "senior", "engineer", "developer"],
    metadata: {
      position: "Senior Software Engineer",
      company: "Mavric",
      duration: "October 2024 - Present",
    },
    embedding_text: `
      Name: Hammad ul Hasan
      Title: Senior Software Engineer and Full Stack Developer
      Current Role: Full Stack Engineer at Mavric
      Expertise: Full Stack Development, AI Systems, Cloud Infrastructure
      Key Skills: React, Next.js, Node.js, Python, AWS, PostgreSQL, MongoDB
      Specializations: Agentic AI, Generative AI, IoT Systems
      Notable Projects: WisePelican, Linus Analytics, AI Agents
    `,
    search_keywords: [
      "hammad",
      "hasan",
      "senior",
      "software engineer",
      "full stack",
      "developer",
      "profile",
      "about",
      "background",
    ],
  });

  return documents;
}

// Generate and display the JSON
function generatePortfolioJSON() {
  console.log("📊 Generating Portfolio JSON for Embeddings...\n");

  const documents = processData();

  // Create output directory
  const outputDir = path.join(process.cwd(), "output");
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  // Generate summary
  const summary = {
    totalDocuments: documents.length,
    byType: documents.reduce((acc, doc) => {
      acc[doc.type] = (acc[doc.type] || 0) + 1;
      return acc;
    }, {}),
    generatedAt: new Date().toISOString(),
  };

  // Save full JSON
  const fullJsonPath = path.join(outputDir, "portfolio-embeddings-full.json");
  fs.writeFileSync(fullJsonPath, JSON.stringify(documents, null, 2));

  // Save summary
  const summaryPath = path.join(outputDir, "portfolio-embeddings-summary.json");
  fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2));

  // Display summary
  console.log("📈 Document Summary:");
  console.log(`Total Documents: ${summary.totalDocuments}`);
  console.log("\nBy Type:");
  Object.entries(summary.byType).forEach(([type, count]) => {
    console.log(`  ${type}: ${count} documents`);
  });

  console.log(`\n📁 Full JSON saved to: ${fullJsonPath}`);
  console.log(`📁 Summary saved to: ${summaryPath}`);

  // Display sample documents
  console.log("\n🔍 Sample Documents:");
  documents.slice(0, 3).forEach((doc, index) => {
    console.log(`\n${index + 1}. ${doc.title} (${doc.type}):`);
    console.log(`   ID: ${doc.id}`);
    console.log(`   Summary: ${doc.summary}`);
    console.log(
      `   Tags: ${doc.tags.slice(0, 5).join(", ")}${
        doc.tags.length > 5 ? "..." : ""
      }`
    );
    console.log(
      `   Embedding Text: "${doc.embedding_text.substring(0, 150)}${
        doc.embedding_text.length > 150 ? "..." : ""
      }"`
    );
  });

  console.log("\n✅ Portfolio JSON generation completed!");
}

generatePortfolioJSON();
