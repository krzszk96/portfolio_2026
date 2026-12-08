import { Portfolio, ProjectLang } from './portfolio.model';

const TYPESCRIPT: ProjectLang = { label: 'TypeScript', dot: 'typescript' };
const AWS: ProjectLang = { label: 'AWS', dot: 'aws' };
const STRIPE: ProjectLang = { label: 'Stripe', dot: 'stripe' };

export const PORTFOLIO_DATA: Portfolio = {
  about: {
    name: 'Krzysztof Szkudlarek',
    bio:
      'Front-end Developer with 4+ years of experience building scalable web applications using ' +
      'Angular, TypeScript, and AWS. Strong focus on performance, modular architecture, and user experience.',
    intro:
      'I build Angular front-ends backed by AWS serverless services, and I use AI tooling to ship them ' +
      "faster without cutting corners on architecture, state, or accessibility. Here's where I focus:",
    highlights: [
      'Frontend: Angular architecture with Signals, NgRx & Nx monorepos for booking flows and ' +
        'data-heavy dashboards at LOT Polish Airlines, built to WCAG 2.1 AA',
      'Serverless AWS: Lambda, API Gateway, DynamoDB, Cognito, CloudFront & CloudFormation for ' +
        'secure, scalable back-ends',
      'AI-assisted development: Claude Code, MCP servers, and spec-driven workflows for faster ' +
        'delivery, refactoring, and code review'
    ]
  },
  contact: {
    name: 'Krzysztof Szkudlarek',
    bio:
      'Front-end Developer with 4+ years of experience building scalable web applications using ' +
      'Angular, TypeScript, and AWS. Strong focus on performance, modular architecture, and user experience.',
    meta: [
      { type: 'education', label: 'B.Sc. Computer Science', href: null },
      { type: 'location', label: 'Warsaw, Poland', href: null },
      { type: 'email', label: 'krzszk96@gmail.com', href: 'mailto:krzszk96@gmail.com' }
    ],
    socials: [
      {
        platform: 'github',
        label: 'GitHub',
        href: 'https://github.com/krzszk96',
        ariaLabel: 'GitHub profile — opens in new tab'
      },
      {
        platform: 'linkedin',
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/krzysiek-szkudlarek/',
        ariaLabel: 'LinkedIn profile — opens in new tab'
      }
    ]
  },
  skills: [
    {
      title: 'Frontend Development',
      skills: [
        { label: 'Angular', dot: 'angular' },
        { label: 'Angular Material', dot: 'angular' },
        { label: 'PrimeNG', dot: 'angular' },
        { label: 'RxJS', dot: 'rxjs' },
        { label: 'NgRx', dot: 'ngrx' },
        { label: 'TypeScript', dot: 'typescript' },
        { label: 'JavaScript', dot: 'javascript' },
        { label: 'Jest', dot: 'jest' }
      ]
    },
    {
      title: 'Backend & APIs',
      skills: [
        { label: 'PostgREST', dot: 'postgres' },
        { label: 'Python', dot: 'python' },
        { label: 'Node.js (Express)', dot: 'node' },
        { label: 'JWT', dot: 'jwt' },
        { label: 'RESTful APIs', dot: 'api' },
        { label: 'Webhooks', dot: 'api' },
        { label: 'Serverless', dot: 'api' }
      ]
    },
    {
      title: 'Cloud & DevOps',
      skills: [
        { label: 'AWS Lambda', dot: 'aws' },
        { label: 'DynamoDB', dot: 'aws' },
        { label: 'Cognito', dot: 'aws' },
        { label: 'CloudFront', dot: 'aws' },
        { label: 'CloudFormation', dot: 'aws' },
        { label: 'Amplify', dot: 'aws' },
        { label: 'S3', dot: 'aws' },
        { label: 'API Gateway', dot: 'aws' },
        { label: 'Git', dot: 'git' }
      ]
    },
    {
      title: 'CMS & E-commerce',
      skills: [
        { label: 'Adobe Experience Manager', dot: 'aem' },
        { label: 'Magento (Adobe Commerce)', dot: 'magento' }
      ]
    },
    {
      title: 'AI-Assisted Development',
      skills: [
        { label: 'Claude Code', dot: 'claude' },
        { label: 'Claude', dot: 'claude' },
        { label: 'ChatGPT', dot: 'openai' },
        { label: 'Kiro', dot: 'kiro' },
        { label: 'MCP Servers', dot: 'ai' },
        { label: 'Spec-Driven Development', dot: 'ai' },
        { label: 'Prompt Engineering', dot: 'ai' },
        { label: 'AI Code Review', dot: 'ai' }
      ]
    },
    {
      title: 'Standards & Tools',
      skills: [
        { label: 'BEM', dot: 'api' },
        { label: 'WCAG', dot: 'api' },
        { label: 'Figma', dot: 'figma' }
      ]
    }
  ],
  certificates: [
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: 'Issued Oct 2026',
      status: { label: 'Completed', variant: 'done' },
      image: '/assets/images/certificates/aws-cloud-practitioner.png'
    },
    {
      title: 'WCAG 2.1 (AA) Application on Websites',
      issuer: 'Widzialni.eu',
      date: 'Issued Sep 2024',
      status: { label: 'Completed', variant: 'done' }
    }
  ],
  education: [
    {
      title: 'B.Sc. in Computer Science',
      subtitle: 'Akademia Ekonomiczno Humanistyczna w Warszawie',
      detail: 'Oct 2016 – Sep 2020 · Specialization: Mobile Applications'
    },
    {
      title: 'English – Professional Working Proficiency',
      subtitle: 'Language Skills',
      detail: 'Used daily in professional environment'
    }
  ],
  experience: [
    {
      id: 'lot-developer',
      role: 'Front-end Developer',
      company: 'Polskie Linie Lotnicze „LOT” S.A.',
      period: 'Jul 2022 - Present · Full-time',
      badgeVariant: 'default',
      employmentType: 'Full-time',
      dateRange: 'Jul 2022 - Present',
      dateDotColor: '#dd0031',
      project: 'Project: Next-Gen Internet Booking Engine (IBE) & LOT Shop&More (E-commerce)',
      cardDescription:
        'Polskie Linie Lotnicze „LOT” S.A. — Built the next-generation Internet Booking Engine (IBE) ' +
        'for lot.com with complex multi-step flows, reactive state, and i18n, and now maintain and improve it ' +
        'in production. Technical owner of the A/B ' +
        'testing process and one of a few engineers trusted to prepare release packages for AEM and the Frontend.',
      responsibilities: [
        'Built the next-generation Internet Booking Engine (IBE) for lot.com with Angular 20 — complex multi-step booking flows, reactive state management, and i18n support optimized for large result sets.',
        'Maintain and improve the booking engine in production since its launch.',
        'Technical owner of the A/B testing process, defining experiment setup, instrumentation, and rollout to validate UX and conversion improvements.',
        'One of only a few engineers trusted to prepare release packages for both AEM and the Frontend, bundling changes across the content and application layers for the deployment team.',
        'Implemented a Nx/Monorepo strategy to unify digital services, increasing code reuse across teams.',
        'Integrated Adobe Experience Manager (AEM) and Adobe Commerce (Magento) to deliver dynamic, personalized user experiences at scale.',
        'Optimized Core Web Vitals and ensured WCAG compliance for global accessibility across all device types.',
        'Work with the latest Angular reactivity — Signals for fine-grained state alongside RxJS and NgRx for complex reactive data flows.'
      ],
      tech: [
        'Angular 20', 'Signals', 'RxJS', 'NgRx', 'TypeScript', 'AEM', 'Adobe Commerce',
        'A/B Testing', 'i18n', 'REST APIs', 'Monorepo (Nx)', 'WCAG'
      ]
    },
    {
      id: 'lincoms-engineer',
      role: 'Front-end Engineer',
      company: 'Lincoms SP. Z O.O.',
      period: 'Nov 2023 - Present · Contract, after hours',
      badgeVariant: 'default',
      employmentType: 'Contract · After hours',
      dateRange: 'Nov 2023 - Present',
      dateDotColor: '#FF9900',
      project: 'Project: Serverless E-commerce Order Management System (OMS)',
      cardDescription:
        'Lincoms SP. Z O.O. — Side contract alongside my full-time role at LOT, done after hours. ' +
        'Led development of a serverless e-commerce Order Management System dashboard ' +
        'using Angular 20 and PrimeNG. Built the UI to consume real-time data from AWS Lambda and DynamoDB. ' +
        'Defined RESTful API contracts and Webhook structures. Implemented secure identity management and RBAC using AWS Cognito.',
      responsibilities: [
        'Side contract engagement, done after hours alongside my full-time role at LOT.',
        'Led the development of a cloud-native serverless Order Management System dashboard using Angular 20 and PrimeNG.',
        'Built the UI to consume real-time data from AWS Lambda and DynamoDB, managing complex state for logistics tracking.',
        'Defined RESTful API contracts and Webhook structures to ensure efficient data flow between the UI and back-end services.',
        'Implemented secure identity management and RBAC using AWS Cognito.',
        'Worked with CloudFormation and Amplify for infrastructure-as-code deployments.',
        'Kept the project on the latest Angular versions and libraries, running framework migrations and dependency upgrades to stay current and secure.'
      ],
      tech: [
        'Angular 20', 'PrimeNG', 'TypeScript', 'Python', 'AWS Lambda', 'DynamoDB', 'Cognito', 'Amplify', 'REST APIs'
      ]
    }
  ],
  projects: {
    work: [
    {
        id: 'lot-booking-engine',
        title: 'LOT.com Booking Engine',
        subtitle: 'Next-generation flight booking system for LOT Polish Airlines',
        status: { label: 'Completed', variant: 'done' },
        description:
          'A next-generation booking engine powering lot.com flight reservations. Focused on performance, ' +
          'accessibility, and seamless user experience for multi-step booking flows across all device types. ' +
          'Delivered and live on lot.com; I now maintain and improve it in production.',
        cardDescription:
          'Next-gen flight booking system. Multi-step forms, reactive state, i18n, performance-optimized for large result sets.',
        features: [
          'Angular 20 with complex multi-step form architecture',
          'Reactive state management for flight search, seat selection, and payment flows',
          'Performance-optimized rendering for large flight result sets',
          'Integrated with backend booking APIs and payment gateways',
          'Internationalization (i18n) for multi-language support',
          'WCAG 2.1 AA accessibility compliance',
          'Monorepo shared with Shop&More for code reuse',
          'In production on lot.com, with ongoing maintenance and improvements'
        ],
        webLink: 'https://www.lot.com/pl/en',
        tech: ['Angular 20', 'TypeScript', 'RxJS', 'NgRx', 'Nx', 'AEM', 'REST APIs', 'i18n', 'Jest', 'WCAG'],
        langs: [TYPESCRIPT],
        primaryStack: 'Angular 20'
      },
      {
        id: 'lot-shop-more',
        title: 'LOT Shop&More',
        subtitle: 'E-commerce platform for LOT Polish Airlines',
        status: { label: 'Completed', variant: 'done' },
        description:
          "A high-performance e-commerce platform serving millions of customers for LOT Polish Airlines. " +
          "Built with a monorepo architecture using Nx, integrated with Adobe's ecosystem for personalized " +
          'content delivery and commerce capabilities.',
        cardDescription:
          'E-commerce platform for LOT Polish Airlines. Angular 20, Nx monorepo, AEM, Adobe Commerce. Full WCAG compliance.',
        features: [
          'Angular 20 with modular architecture and lazy-loaded feature modules',
          'Nx monorepo for shared libraries and unified CI/CD pipelines',
          'Adobe Experience Manager integration for dynamic content',
          'Adobe Commerce (Magento) for product catalog and checkout',
          'RxJS and NgRx for reactive state management',
          'Core Web Vitals optimization achieving 90+ Lighthouse scores',
          'Full WCAG 2.1 AA compliance across all device types',
          'BEM methodology for maintainable CSS architecture'
        ],
        webLink: 'https://www.lot.com/pl/en/shop-and-more',
        tech: ['Angular 20', 'TypeScript', 'RxJS', 'NgRx', 'Nx', 'AEM', 'Magento', 'REST APIs', 'i18n', 'Jest', 'WCAG'],
        langs: [TYPESCRIPT],
        primaryStack: 'Angular 20'
      },
      {
        id: 'serverless-oms',
        title: 'Serverless OMS',
        subtitle: 'Cloud-Native Order Management System',
        status: { label: 'In Progress', variant: 'progress' },
        description:
          'A serverless e-commerce Order Management System built entirely on AWS infrastructure. ' +
          'Features real-time order tracking, logistics state management, and secure multi-tenant access control.',
        cardDescription:
          'Cloud-native Order Management System. Angular 20, PrimeNG, AWS Lambda, DynamoDB, Cognito. Real-time logistics tracking.',
        features: [
          'Angular 20 dashboard with PrimeNG component library',
          'AWS Lambda for serverless compute with Python handlers',
          'DynamoDB for high-throughput NoSQL data storage',
          'Real-time data consumption with WebSocket and polling strategies',
          'Complex logistics state tracking with visual pipeline views',
          'AWS Cognito for identity management and RBAC',
          'RESTful API contracts with OpenAPI specifications',
          'Webhook integrations for third-party service notifications',
          'CloudFormation and Amplify for IaC deployments'
        ],
        webLink: 'https://synapse-oms.pl',
        tech: ['Angular 20', 'PrimeNG', 'TypeScript', 'Python', 'AWS Lambda', 'DynamoDB', 'Cognito', 'Amplify', 'CloudFormation'],
        langs: [AWS, TYPESCRIPT],
        primaryStack: 'Angular 20'
      }
    ],
    personal: [
      {
        id: 'portfolio-2026',
        title: 'Portfolio 2026',
        subtitle: 'This website — GitHub-inspired developer portfolio',
        status: { label: 'Completed', variant: 'done' },
        description:
          "A personal portfolio inspired by GitHub's profile page. Built with Angular 21 and hosted on AWS, " +
          'with all content driven by typed data and the infrastructure defined as code. The source is public on GitHub.',
        cardDescription:
          'This website — Angular 21 with Signals, data-driven content, WCAG 2.1 AA, and AWS infrastructure as code (SAM, CloudFront, Route 53).',
        features: [
          'Angular 21 standalone components with Signals, OnPush change detection and lazy-loaded routes',
          'Data-driven content: one typed data file served through a service, ready to swap for a real API',
          'Accessibility to WCAG 2.1 AA: skip link, semantic landmarks, keyboard support and screen reader text',
          'Responsive layout from desktop down to mobile, with BEM and shared SCSS variables and mixins',
          'Infrastructure as code with AWS SAM: private S3 bucket behind CloudFront with Origin Access Control, Route 53 DNS',
          'CloudFront Function for the www redirect and app routing, with real 404s',
          'Cache strategy: hashed assets cached for a year, index.html revalidated on every request',
          'Pre-commit hook that blocks secrets and AWS account ids from the public repository',
          'Unit tests with Vitest'
        ],
        webLink: 'https://www.krzszk.pl',
        tech: ['Angular 21', 'TypeScript', 'Signals', 'RxJS', 'SCSS', 'Vitest', 'AWS SAM', 'CloudFront', 'S3', 'Route 53'],
        langs: [AWS, TYPESCRIPT],
        primaryStack: 'Angular 21'
      },
      {
        id: 'vowprintables',
        title: 'VowPrintables',
        subtitle: 'Online shop selling editable Canva wedding invitation templates',
        status: { label: 'Completed', variant: 'done' },
        description:
          'A live e-commerce shop selling editable, printable wedding invitation templates made in Canva. ' +
          'Built with Angular 21 on an AWS serverless backend, with Stripe Checkout and automated digital delivery.',
        cardDescription:
          'Live shop selling Canva wedding invitation templates. Angular 21, AWS serverless backend, Stripe Checkout, automated digital delivery.',
        features: [
          'Angular 21 storefront with product catalog, collections, cart and responsive UI',
          'Stripe Checkout with BLIK, Przelewy24, Google Pay and Apple Pay; orders confirmed by a verified webhook',
          'Automated delivery: confirmation email via Amazon SES with Canva links and terms PDF',
          'Admin panel secured with Amazon Cognito for managing products, collections and image uploads',
          'Serverless backend: API Gateway, two Lambda functions and DynamoDB, defined with AWS SAM',
          'CloudFront + S3 hosting with custom domain, Route 53 and monitoring alarms'
        ],
        webLink: 'https://vowprintables.pl',
        tech: ['Angular 21', 'TypeScript', 'Stripe', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'Cognito', 'SES', 'S3', 'CloudFront', 'AWS SAM'],
        langs: [AWS, TYPESCRIPT, STRIPE],
        primaryStack: 'Angular 21'
      }
      // Job Tracker is hidden for now. Its stack is changing, so the tech list and features
      // below are out of date. Update them to the new stack before showing the project again.
      // {
      //   id: 'job-hunting-stats',
      //   title: 'Job Tracker',
      //   subtitle: 'SaaS tool for job seekers — one-time payment model',
      //   status: { label: 'In Progress', variant: 'progress' },
      //   description:
      //     'A productivity SaaS tool for job seekers. One-time Stripe payment unlocks full access. ' +
      //     'Built with Angular 21 and AWS serverless infrastructure.',
      //   cardDescription:
      //     'SaaS tool for job seekers. Angular 21, AWS serverless, Stripe one-time payment model.',
      //   features: [
      //     'Angular 21 frontend with responsive UI',
      //     'Stripe one-time payment integration',
      //     'AWS Lambda and DynamoDB for serverless backend',
      //     'AWS Cognito for user authentication',
      //     'CloudFront + S3 for hosting and delivery'
      //   ],
      //   webLink: null,
      //   tech: ['Angular 21', 'TypeScript', 'Stripe', 'AWS Lambda', 'DynamoDB', 'Cognito', 'S3', 'CloudFront', 'CloudFormation'],
      //   langs: [AWS, TYPESCRIPT, STRIPE],
      //   primaryStack: 'Angular 21'
      // }
    ]
  }
};
