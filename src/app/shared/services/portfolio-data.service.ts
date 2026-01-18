import { Injectable } from '@angular/core';
import {
  ContactInfo,
  Education,
  Project,
  Skill,
  SocialLink,
  Testimonial,
  WorkExperience,
} from '../models';

@Injectable({
  providedIn: 'root',
})
export class PortfolioDataService {
  private readonly profileName = 'I am Erick';
  private readonly profileTitle = 'Senior FrontEnd Software Engineer';
  private readonly profileDescription = `Passionate about technology with more than 6 years of experience in IT. Web developer with Angular, TypeScript and Node.js, 
    working with SCRUM methodology. Specialized in creating scalable and performant frontend solutions with a strong focus 
    on user experience and clean code principles.`;

  private readonly socialLinks: SocialLink[] = [
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/erickjblancob', icon: 'linkedin.svg' },
  ];

  private readonly contactInfo: ContactInfo = {
    email: 'nomail@outlook.es',
    phone: '+56912345678',
    location: 'Santiago, Chile',
  };

  private readonly projects: Project[] = [
    {
      id: 'project-1',
      title: 'E-commerce Platform',
      imageUrl: 'https://images.unsplash.com/photo-1656618724305-a4257e46e847?q=80&w=320',
      link: '#',
    },
    {
      id: 'project-2',
      title: 'Task Management App',
      imageUrl: 'https://images.unsplash.com/photo-1616427592793-67b858804534?q=80&w=320',
      link: '#',
    },
    {
      id: 'project-3',
      title: 'Analytics Dashboard',
      imageUrl: 'https://images.unsplash.com/photo-1516131206008-dd041a9764fd?q=80&w=320',
      link: '#',
    },
    {
      id: 'project-4',
      title: 'Schedule',
      imageUrl: 'https://images.unsplash.com/photo-1654131300276-db70adf4f85d?q=80&w=320',
      link: '#',
    },
  ];

  private readonly skills: Skill[] = [
    {
      category: 'Frontend',
      items: [
        'Angular 20',
        'Angular 18',
        'Angular 14',
        'Angular 13',
        'TypeScript',
        'RxJS',
        'Material Design',
        'Web Components',
      ],
    },
    {
      category: 'Backend',
      items: ['Node.js', 'Express', 'REST APIs'],
    },
    {
      category: 'Tools & DevOps',
      items: ['Docker', 'GitLab CI/CD', 'Git', 'Linux Administration', 'Jest', 'Karma/Jasmine'],
    },
    {
      category: 'Payment Systems',
      items: ['Stripe', 'MercadoPago'],
    },
    {
      category: 'Monitoring & Analytics',
      items: ['Google Analytics', 'Kibana', 'Datadog', 'SonarQube'],
    },
  ];

  private readonly workExperience: WorkExperience[] = [
    {
      id: 'work-1',
      startYear: 2022,
      endYear: null,
      position: 'Senior FrontEnd Software Engineer',
      company: 'Falabella Financiero',
      description:
        'Leading frontend development with modern Angular versions, implementing best practices and mentoring team members.',
      accomplishments: [
        'Development with Angular 20, 18 and 14',
        'Implementation of generative AI tools (Github Copilot, ChatGPT)',
        'Web Components and libraries creation',
        'Container management with Docker',
        'GitLab CI/CD configuration',
        'Performance optimization with Google Analytics and monitoring tools',
      ],
      logo: 'falabella.jpeg',
    },
    {
      id: 'work-2',
      startYear: 2021,
      endYear: 2022,
      position: 'Full Stack Developer (MEAN)',
      company: 'Tata Consultancy Services',
      description: 'Developed full-stack applications using Angular and Node.js with Express.',
      accomplishments: [
        'Angular 13 + Material development',
        'REST APIs with Node.js + Express',
        'Unit testing with Karma/Jasmine',
        'Code quality analysis with SonarQube',
        'Development in WSL environment',
      ],
      logo: 'tcs.jpeg',
    },
    {
      id: 'work-3',
      startYear: 2019,
      endYear: 2021,
      position: 'FrontEnd Developer',
      company: 'everis',
      description:
        'Frontend development and streaming platform registration feature implementation.',
      accomplishments: [
        'Angular framework development',
        'Streaming platform registration module',
        'Node.js + Express backend support',
        'Code quality management with Kiuwan',
        'CI/CD pipeline implementation',
      ],
      logo: 'nttdata.jpeg',
    },
    {
      id: 'work-4',
      startYear: 2019,
      endYear: 2019,
      position: 'Technical Support Analyst',
      company: 'DDBseven Digital Dashboard',
      description: 'Technical support and point of sale management.',
      accomplishments: [
        'Support analysis and issue resolution',
        'Point of sale management system administration',
      ],
      logo: 'ddb.jpeg',
    },
    {
      id: 'work-5',
      startYear: 2017,
      endYear: 2019,
      position: 'Solutions Assistant',
      company: 'COASIN Group',
      description: 'Active Directory and system administration.',
      accomplishments: [
        'Active Directory account creation and management',
        'OCSInventory implementation',
        'Batch file scripting',
      ],
      logo: 'coasin.jpeg',
    },
  ];

  private readonly education: Education[] = [
    {
      id: 'edu-1',
      year: '2007 - 2015',
      degree: 'Ingeniero de Sistemas (Systems Engineer)',
      institution: 'Santiago Mariño Universidad',
      icon: 'graduation-cap',
    },
    {
      id: 'edu-2',
      year: '2018 - 2019',
      degree: 'Experto Universitario en Infraestructura Tecnológica de Software',
      institution: 'Universidad Europea del Atlántico',
      icon: 'certificate',
    },
  ];

  private readonly testimonials: Testimonial[] = [
    {
      id: 'testimonial-1',
      text: 'Excellent developer with deep knowledge of modern web technologies.',
      author: 'John Smith',
      authorImage: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=320&h=320',
    },
    {
      id: 'testimonial-2',
      text: 'Great communication skills and ability to deliver on time.',
      author: 'Jane Doe',
      authorImage: 'https://images.unsplash.com/photo-1671726203390-cdc4354ee2eb?w=320&h=320',
    },
  ];

  getProfileName(): string {
    return this.profileName;
  }

  getProfileTitle(): string {
    return this.profileTitle;
  }

  getProfileDescription(): string {
    return this.profileDescription;
  }

  getSocialLinks(): SocialLink[] {
    return this.socialLinks;
  }

  getContactInfo(): ContactInfo {
    return this.contactInfo;
  }

  getProjects(): Project[] {
    return this.projects;
  }

  getSkills(): Skill[] {
    return this.skills;
  }

  getWorkExperience(): WorkExperience[] {
    return this.workExperience;
  }

  getEducation(): Education[] {
    return this.education;
  }

  getTestimonials(): Testimonial[] {
    return this.testimonials;
  }
}
