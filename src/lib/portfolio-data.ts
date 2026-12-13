import {
  awards,
  experiences,
  projects,
  services,
  technologies,
  testimonials,
} from "@/utils/constants";

// Structured data types for better embedding and retrieval
export interface PortfolioDocument {
  id: string;
  type:
    | "project"
    | "experience"
    | "skill"
    | "service"
    | "testimonial"
    | "award"
    | "profile"
    | "achievement";
  title: string;
  content: string;
  summary: string;
  tags: string[];
  metadata: {
    year?: number;
    company?: string;
    category?: string[];
    technologies?: string[];
    url?: string;
    author?: string;
    position?: string;
    provider?: string;
    impact?: string;
    duration?: string;
  };
  embedding_text: string; // Optimized text for embeddings
  search_keywords: string[]; // Keywords for better retrieval
}

export class PortfolioDataProcessor {
  private documents: PortfolioDocument[] = [];

  constructor() {
    this.processAllData();
  }

  private processAllData() {
    this.processProjects();
    this.processExperiences();
    this.processSkills();
    this.processServices();
    this.processTestimonials();
    this.processAwards();
    this.processProfile();
  }

  private processProjects() {
    projects.forEach((project, index) => {
      const doc: PortfolioDocument = {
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
      };
      this.documents.push(doc);
    });
  }

  private processExperiences() {
    experiences.forEach((exp, index) => {
      const doc: PortfolioDocument = {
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
      };
      this.documents.push(doc);
    });
  }

  private processSkills() {
    const techGroups = {
      Frontend: technologies.filter((t) =>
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
      Backend: technologies.filter((t) =>
        ["Node.js", "Python", "NestJS", "Django"].some((tech) =>
          t.name.toLowerCase().includes(tech.toLowerCase())
        )
      ),
      Database: technologies.filter((t) =>
        ["PostgreSQL", "MongoDB", "MySQL"].some((tech) =>
          t.name.toLowerCase().includes(tech.toLowerCase())
        )
      ),
      Cloud: technologies.filter((t) =>
        ["AWS", "Google Cloud", "Firebase", "Vercel", "Netlify"].some((tech) =>
          t.name.toLowerCase().includes(tech.toLowerCase())
        )
      ),
      "AI/ML": technologies.filter((t) =>
        ["OpenAI", "ChatGPT", "Gemini", "AI", "Machine Learning"].some((tech) =>
          t.name.toLowerCase().includes(tech.toLowerCase())
        )
      ),
      Tools: technologies.filter((t) =>
        ["Docker", "Git", "Postman", "Figma"].some((tech) =>
          t.name.toLowerCase().includes(tech.toLowerCase())
        )
      ),
    };

    Object.entries(techGroups).forEach(([category, techs]) => {
      if (techs.length > 0) {
        const doc: PortfolioDocument = {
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
        };
        this.documents.push(doc);
      }
    });
  }

  private processServices() {
    services.forEach((service, index) => {
      const doc: PortfolioDocument = {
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
      };
      this.documents.push(doc);
    });
  }

  private processTestimonials() {
    testimonials.forEach((testimonial, index) => {
      const doc: PortfolioDocument = {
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
      };
      this.documents.push(doc);
    });
  }

  private processAwards() {
    awards.forEach((award, index) => {
      const doc: PortfolioDocument = {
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
      };
      this.documents.push(doc);
    });
  }

  private processProfile() {
    const doc: PortfolioDocument = {
      id: "profile_main",
      type: "profile",
      title: "Hammad ul Hasan - Full Stack JavaScript Engineer",
      content: `
        Hammad ul Hasan is a Full Stack JavaScript Engineer with 8+ years of experience building modern web applications using JavaScript, TypeScript, React, Node, NestJS, and Express.
        
        Current Role: Senior Software Engineer at Mavric / Devigital Systems (September 2020 - Present)
        Previous Experience: Software Engineer at AllZone Technologies, Associate Software Engineer at Securehops
        
        Key Expertise:
        - Full Stack Development (React, Next.js, NestJS, Node.js)
        - Databases (PostgreSQL, MySQL, MongoDB)
        - Cloud & DevOps (AWS, Firebase, Heroku)
        - Team Leadership and Mentoring
        - GraphQL APIs
        
        Notable Projects: Stay, EchoDrop, Touchtight Coaching, Tablecloth, Welfie
      `,
      summary:
        "Full Stack JavaScript Engineer specializing in React, Next.js, and NestJS",
      tags: [
        "profile",
        "about",
        "background",
        "senior",
        "engineer",
        "developer",
      ],
      metadata: {
        position: "Senior Software Engineer",
        company: "Mavric",
        duration: "September 2020 - Present",
      },
      embedding_text: `
        Name: Hammad ul Hasan
        Title: Full Stack JavaScript Engineer
        Current Role: Senior Software Engineer at Mavric
        Expertise: Full Stack Development, SaaS Platforms, System Optimization
        Key Skills: React, Next.js, NestJS, Node.js, TypeScript, PostgreSQL, MongoDB, AWS
        Notable Projects: Stay, EchoDrop, Touchtight, Tablecloth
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
    };
    this.documents.push(doc);
  }

  public getDocuments(): PortfolioDocument[] {
    return this.documents;
  }

  public getDocumentsByType(
    type: PortfolioDocument["type"]
  ): PortfolioDocument[] {
    return this.documents.filter((doc) => doc.type === type);
  }

  public searchDocuments(query: string): PortfolioDocument[] {
    const lowerQuery = query.toLowerCase();
    return this.documents.filter(
      (doc) =>
        doc.search_keywords.some((keyword) => keyword.includes(lowerQuery)) ||
        doc.title.toLowerCase().includes(lowerQuery) ||
        doc.content.toLowerCase().includes(lowerQuery) ||
        doc.embedding_text.toLowerCase().includes(lowerQuery)
    );
  }

  public getDocumentById(id: string): PortfolioDocument | undefined {
    return this.documents.find((doc) => doc.id === id);
  }
}

// Export singleton instance
export const portfolioData = new PortfolioDataProcessor();
