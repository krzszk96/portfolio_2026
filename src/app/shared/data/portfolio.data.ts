import { Portfolio, ProjectLang } from './portfolio.model';

const ANGULAR_20: ProjectLang = { label: 'Angular 20', dot: 'angular' };
const ANGULAR_21: ProjectLang = { label: 'Angular 21', dot: 'angular' };
const TYPESCRIPT: ProjectLang = { label: 'TypeScript', dot: 'typescript' };
const AWS: ProjectLang = { label: 'AWS', dot: 'aws' };
const STRIPE: ProjectLang = { label: 'Stripe', dot: 'stripe' };

const EMAIL = 'krzszk96@gmail.com';

export const PORTFOLIO_DATA: Portfolio = {
  hero: {
    name: 'Krzysztof Szkudlarek',
    tagline: 'Front-end developer, Warsaw',
    availability: 'Open to new roles',
    avatar: '/assets/images/profile.webp',
    headline: 'I build the booking engine',
    headlineDim: 'behind lot.com.',
    intro:
      'Four years of Angular for LOT Polish Airlines, plus serverless AWS back ends I design and ship myself. ' +
      'Accessible by default, measured in production.',
    commitCard: {
      branch: 'HEAD → main',
      repo: 'lot.com',
      message: 'Maintaining the booking engine in production',
      tags: ['A/B testing owner', 'AEM releases', 'WCAG 2.1 AA']
    }
  },
  about: {
    statement: 'I build Angular front ends backed by AWS serverless services,',
    statementDim:
      'and I use AI tooling to ship them faster without cutting corners on architecture, state or accessibility.',
    highlights: [
      { title: 'lot.com', detail: 'booking engine, live' },
      { title: 'A/B testing', detail: 'technical owner' },
      { title: 'AWS Certified', detail: 'Cloud Practitioner' },
      { title: 'WCAG 2.1 AA', detail: 'a11y by default' }
    ],
    profile: {
      role: 'Front-end developer',
      based: 'Warsaw, Poland',
      experience: '4+ years',
      focus: {
        frontend: ['Angular', 'Signals', 'NgRx', 'Nx'],
        serverless: ['Lambda', 'DynamoDB', 'Cognito'],
        ai: ['Claude Code', 'MCP servers']
      },
      accessibility: 'WCAG 2.1 AA'
    }
  },
  contact: {
    name: 'Krzysztof Szkudlarek',
    role: 'front-end developer',
    email: EMAIL,
    heading: 'Have an Angular role in mind?',
    headingDim: "Let's talk.",
    note: 'Based in Warsaw, open to remote and hybrid.',
    socials: [
      {
        platform: 'linkedin',
        label: 'LinkedIn',
        handle: '/in/krzysiek-szkudlarek',
        href: 'https://www.linkedin.com/in/krzysiek-szkudlarek/',
        ariaLabel: 'LinkedIn profile, opens in new tab'
      },
      {
        platform: 'github',
        label: 'GitHub',
        handle: 'krzszk96',
        href: 'https://github.com/krzszk96',
        ariaLabel: 'GitHub profile, opens in new tab'
      }
    ],
    cv: {
      href: '/Krzysztof_Szkudlarek_CV.pdf',
      label: 'CV',
      ariaLabel: 'Download CV, PDF'
    }
  },
  skills: [
    {
      title: 'Frontend Development',
      pkg: 'frontend',
      skills: [
        { label: 'Angular', dot: 'angular' },
        { label: 'Signals', dot: 'angular' },
        { label: 'Angular Material', dot: 'angular' },
        { label: 'PrimeNG', dot: 'angular' },
        { label: 'RxJS', dot: 'rxjs' },
        { label: 'NgRx', dot: 'ngrx' },
        { label: 'TypeScript', dot: 'typescript' },
        { label: 'JavaScript', dot: 'javascript' },
        { label: 'HTML / CSS / SCSS', dot: 'scss' },
        { label: 'Jest', dot: 'jest' },
        { label: 'Vitest', dot: 'vitest' }
      ]
    },
    {
      title: 'Backend & APIs',
      pkg: 'backend-apis',
      skills: [
        { label: 'Python', dot: 'python' },
        { label: 'Node.js (Express)', dot: 'node', pkg: 'node-express' },
        { label: 'JWT', dot: 'jwt' },
        { label: 'RESTful APIs', dot: 'api', pkg: 'rest-apis' },
        { label: 'Webhooks', dot: 'api' },
        { label: 'Stripe', dot: 'stripe' },
        { label: 'Serverless', dot: 'api' }
      ]
    },
    {
      title: 'Cloud & DevOps',
      pkg: 'cloud-devops',
      skills: [
        { label: 'AWS Lambda', dot: 'aws' },
        { label: 'DynamoDB', dot: 'aws' },
        { label: 'Cognito', dot: 'aws' },
        { label: 'CloudFront', dot: 'aws' },
        { label: 'CloudFormation', dot: 'aws' },
        { label: 'AWS SAM', dot: 'aws' },
        { label: 'Amplify', dot: 'aws' },
        { label: 'S3', dot: 'aws' },
        { label: 'API Gateway', dot: 'aws' },
        { label: 'SES', dot: 'aws' },
        { label: 'Route 53', dot: 'aws' },
        { label: 'Git', dot: 'git' }
      ]
    },
    {
      title: 'AI-Assisted Development',
      pkg: 'ai-assisted',
      skills: [
        { label: 'Claude Code', dot: 'claude' },
        { label: 'Kiro', dot: 'kiro' },
        { label: 'MCP Servers', dot: 'ai' },
        { label: 'Spec-Driven Development', dot: 'ai', pkg: 'spec-driven-dev' },
        { label: 'AI Code Review', dot: 'ai' }
      ]
    },
    {
      title: 'CMS & E-commerce',
      pkg: 'cms-ecommerce',
      skills: [
        { label: 'Adobe Experience Manager', dot: 'aem' },
        { label: 'Magento (Adobe Commerce)', dot: 'magento', pkg: 'magento' }
      ]
    },
    {
      title: 'Standards & Tools',
      pkg: 'standards-tools',
      skills: [
        { label: 'Nx', dot: 'nx' },
        { label: 'BEM', dot: 'bem' },
        { label: 'WCAG', dot: 'wcag' },
        { label: 'Figma', dot: 'figma' }
      ]
    }
  ],
  certificates: [
    {
      title: 'AWS Certified Cloud Practitioner',
      issuer: 'Amazon Web Services',
      date: 'Issued Oct 2026',
      image: '/assets/images/certificates/aws-cloud-practitioner.png'
    },
    {
      title: 'WCAG 2.1 (AA) Application on Websites',
      issuer: 'Widzialni.eu',
      date: 'Issued Sep 2024'
    }
  ],
  education: [
    {
      heading: 'Degree',
      icon: 'degree',
      title: 'B.Sc. in Computer Science',
      subtitle: 'Akademia Ekonomiczno-Humanistyczna w Warszawie',
      detail: '2016 – 2020 · Mobile Applications'
    },
    {
      heading: 'Languages',
      icon: 'language',
      title: 'English, professional working proficiency',
      subtitle: 'Used daily at work'
    }
  ],
  experience: [
    {
      id: 'lot-developer',
      role: 'Front-end Developer',
      company: 'Polskie Linie Lotnicze „LOT” S.A.',
      companyShort: 'LOT Polish Airlines',
      logo: 'LOT',
      branch: 'lot/main',
      branchVariant: 'blue',
      repo: 'lot / booking-engine',
      startDate: 'Jul 2022',
      dateRange: 'Jul 2022 – present',
      employmentType: 'Full-time',
      commitment: 'Full-time',
      location: 'Warsaw, Poland',
      accentColor: '#dd0031',
      project: 'Next-gen Internet Booking Engine (IBE) and LOT Shop&More',
      summary:
        'Built the next-generation booking engine for lot.com and now maintain it in production. ' +
        'Technical owner of A/B testing, and one of a few engineers trusted to prepare AEM and front-end releases.',
      badges: [
        { label: 'Booking engine', state: 'merged' },
        { label: 'Shop&More', state: 'merged' },
        { label: 'Nx monorepo', state: 'merged' }
      ],
      highlights: [
        { title: 'Booking engine for lot.com', text: 'Built, launched, maintained since.', state: 'merged' },
        { title: 'A/B testing process', text: 'Technical owner: setup, instrumentation, rollout.', state: 'merged' },
        { title: 'AEM + front-end releases', text: 'One of a few engineers trusted to package them.', state: 'merged' }
      ],
      commits: [
        'Built the booking engine with Angular 20: multi-step flows, reactive state, i18n, fast with large result sets.',
        'Own the A/B testing process to validate UX and conversion improvements.',
        'Prepare release packages across the content and application layers for the deployment team.',
        'Introduced an Nx monorepo strategy to unify digital services and reuse code across teams.',
        'Integrated Adobe Experience Manager and Adobe Commerce (Magento) for personalized experiences.',
        'Optimized Core Web Vitals and ensured WCAG compliance on all device types.',
        'Use Signals for fine-grained state, alongside RxJS and NgRx for complex data flows.'
      ],
      tech: [
        'Angular 20', 'Signals', 'RxJS', 'NgRx', 'TypeScript', 'AEM', 'Adobe Commerce',
        'A/B Testing', 'i18n', 'REST APIs', 'Monorepo (Nx)', 'WCAG'
      ]
    },
    {
      id: 'lincoms-engineer',
      role: 'Front-end Engineer',
      company: 'Lincoms Sp. z o.o.',
      companyShort: 'Lincoms',
      logo: 'L',
      branch: 'lincoms/contract',
      branchVariant: 'amber',
      repo: 'lincoms / serverless-oms',
      startDate: 'Nov 2023',
      dateRange: 'Nov 2023 – present',
      employmentType: 'Contract, after hours',
      commitment: 'After hours',
      location: 'Remote',
      accentColor: '#ff9900',
      project: 'Serverless e-commerce Order Management System (OMS)',
      summary:
        'Lead the development of a serverless order management dashboard: Angular and PrimeNG on Lambda ' +
        'and DynamoDB, API and webhook contracts, RBAC with Cognito.',
      badges: [{ label: 'Serverless OMS, in progress', state: 'open' }],
      highlights: [
        { title: 'Serverless OMS dashboard', text: 'Lead developer, Angular 20 and PrimeNG.', state: 'open' },
        { title: 'API and webhook contracts', text: 'REST structures between UI and back end.', state: 'merged' },
        { title: 'RBAC with Cognito', text: 'Secure identity management and roles.', state: 'merged' }
      ],
      commits: [
        'Side contract, done after hours alongside my full-time role at LOT.',
        'Built the UI on real-time data from AWS Lambda and DynamoDB, with complex logistics state.',
        'Defined RESTful API contracts and webhook structures between the UI and back-end services.',
        'Implemented secure identity management and RBAC using AWS Cognito.',
        'Worked with CloudFormation and Amplify for infrastructure-as-code deployments.',
        'Keep the project on the latest Angular versions with framework migrations and upgrades.'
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
        state: 'live',
        description:
          'A next-generation booking engine powering lot.com flight reservations. Focused on performance, ' +
          'accessibility and a seamless multi-step booking flow on every device. Delivered and live on lot.com; ' +
          'I now maintain and improve it in production.',
        cardDescription: 'Next-gen flight booking. Multi-step forms, reactive state, i18n, fast with large result sets.',
        features: [
          'Angular 20 with complex multi-step form architecture',
          'Reactive state for flight search, seat selection and payment',
          'Performance-optimized rendering for large flight result sets',
          'Integrated with booking APIs and payment gateways',
          'Internationalization (i18n) for multi-language support',
          'WCAG 2.1 AA accessibility compliance',
          'Monorepo shared with Shop&More for code reuse',
          'In production, with ongoing maintenance and improvements'
        ],
        webLink: 'https://www.lot.com/pl/en',
        linkLabel: 'Visit lot.com',
        shortUrl: 'lot.com',
        cover: '/assets/images/projects/lot-booking.webp',
        accentColor: '#1f6feb',
        role: 'Front-end developer, LOT',
        stack: 'Angular 20 · Nx',
        tech: ['Angular 20', 'TypeScript', 'RxJS', 'NgRx', 'Nx', 'AEM', 'REST APIs', 'i18n', 'Jest', 'WCAG'],
        langs: [ANGULAR_20, TYPESCRIPT]
      },
      {
        id: 'lot-shop-more',
        title: 'LOT Shop&More',
        subtitle: 'E-commerce platform for LOT Polish Airlines',
        state: 'live',
        description:
          'A high-performance e-commerce platform serving millions of LOT customers. Built as an Nx monorepo ' +
          "and integrated with Adobe's ecosystem for personalized content and commerce.",
        cardDescription: 'E-commerce for LOT Polish Airlines. Nx monorepo, AEM, Adobe Commerce, full WCAG compliance.',
        features: [
          'Angular 20 with lazy-loaded feature modules',
          'Nx monorepo for shared libraries and unified CI/CD',
          'Adobe Experience Manager for dynamic content',
          'Adobe Commerce (Magento) catalog and checkout',
          'RxJS and NgRx for reactive state',
          'Core Web Vitals work, 90+ Lighthouse scores',
          'Full WCAG 2.1 AA compliance on all devices',
          'BEM methodology for maintainable CSS'
        ],
        webLink: 'https://www.lot.com/pl/en/shop-and-more',
        linkLabel: 'Visit Shop&More',
        shortUrl: 'lot.com/shop-and-more',
        cover: '/assets/images/projects/shop-and-more.webp',
        accentColor: '#a371f7',
        role: 'Front-end developer, LOT',
        stack: 'Angular 20 · AEM',
        tech: ['Angular 20', 'TypeScript', 'RxJS', 'NgRx', 'Nx', 'AEM', 'Magento', 'REST APIs', 'i18n', 'Jest', 'WCAG'],
        langs: [ANGULAR_20, TYPESCRIPT]
      },
      {
        id: 'serverless-oms',
        title: 'Serverless OMS',
        subtitle: 'Cloud-native order management system',
        state: 'building',
        description:
          'A serverless e-commerce order management system built entirely on AWS. Real-time order tracking, ' +
          'logistics state management and secure multi-tenant access control.',
        cardDescription:
          'Order management on AWS. PrimeNG dashboard, Lambda, DynamoDB, Cognito, real-time logistics tracking.',
        features: [
          'Angular 20 dashboard with PrimeNG',
          'AWS Lambda with Python handlers',
          'DynamoDB for high-throughput storage',
          'Real-time data with WebSocket and polling',
          'Logistics state tracking with pipeline views',
          'Cognito for identity and RBAC',
          'REST contracts with OpenAPI specifications',
          'Webhooks for third-party notifications'
        ],
        webLink: 'https://synapse-oms.pl',
        linkLabel: 'Visit synapse-oms.pl',
        shortUrl: 'synapse-oms.pl',
        cover: '/assets/images/projects/serverless-oms.webp',
        accentColor: '#ff9900',
        role: 'Lead front-end developer, Lincoms',
        stack: 'Angular 20 · AWS',
        tech: ['Angular 20', 'PrimeNG', 'TypeScript', 'Python', 'AWS Lambda', 'DynamoDB', 'Cognito', 'Amplify', 'CloudFormation'],
        langs: [AWS, TYPESCRIPT]
      }
    ],
    personal: [
      {
        id: 'portfolio-2026',
        title: 'Portfolio 2026',
        subtitle: "This website, inspired by GitHub's profile page",
        state: 'live',
        description:
          'Built with Angular 21 and hosted on AWS. All content comes from one typed data file, and the ' +
          'infrastructure is defined as code. The source is public on GitHub.',
        cardDescription:
          'This website. Angular 21 with Signals, typed data-driven content, WCAG 2.1 AA, and AWS infrastructure ' +
          'as code with SAM, CloudFront and Route 53.',
        features: [
          'Standalone components, Signals, OnPush, lazy routes',
          'Typed content behind a service, ready for a real API',
          'WCAG 2.1 AA: skip link, landmarks, keyboard, screen readers',
          'S3 behind CloudFront with OAC, Route 53 DNS, via AWS SAM',
          'CloudFront Function for www redirect and real 404s',
          'Hashed assets cached for a year, HTML revalidated',
          'Pre-commit hook blocks secrets and account ids',
          'Unit tests with Vitest'
        ],
        webLink: 'https://www.krzszk.pl',
        linkLabel: 'View source',
        sourceLink: 'https://github.com/krzszk96/portfolio_2026',
        shortUrl: 'krzszk.pl',
        cover: '/assets/images/projects/portfolio.webp',
        accentColor: '#39d353',
        role: 'Solo: design, code, infrastructure',
        stack: 'Angular 21 · AWS SAM',
        tech: ['Angular 21', 'TypeScript', 'Signals', 'RxJS', 'SCSS', 'Vitest', 'AWS SAM', 'CloudFront', 'S3', 'Route 53'],
        langs: [ANGULAR_21, AWS, TYPESCRIPT],
        terminal: {
          title: 'deploy',
          lines: [
            { kind: 'command', text: 'npm run deploy:frontend' },
            { kind: 'output', text: '› ng build' },
            { kind: 'output', text: '› aws s3 sync dist/ s3://… (hashed assets: immutable, 1 year)' },
            { kind: 'output', text: '› cloudfront create-invalidation /*' },
            { kind: 'success', text: 'Deployed to https://www.krzszk.pl' }
          ]
        }
      },
      {
        id: 'vowprintables',
        title: 'VowPrintables',
        subtitle: 'Online shop for editable Canva wedding invitations',
        state: 'live',
        description:
          'A live shop selling editable, printable wedding invitation templates made in Canva. Angular 21 on a ' +
          'serverless AWS back end, with Stripe Checkout and automated digital delivery.',
        cardDescription:
          'Live shop for Canva wedding invitation templates. Angular 21 on a serverless AWS back end, ' +
          'Stripe Checkout and automated digital delivery.',
        features: [
          'Storefront with catalog, collections and cart',
          'Stripe Checkout: BLIK, Przelewy24, Google Pay, Apple Pay',
          'Orders confirmed by a verified Stripe webhook',
          'Automated delivery email via Amazon SES',
          'Admin panel secured with Amazon Cognito',
          'API Gateway, two Lambdas and DynamoDB, via AWS SAM',
          'CloudFront and S3 hosting, Route 53, alarms'
        ],
        webLink: 'https://vowprintables.pl',
        linkLabel: 'Visit vowprintables.pl',
        shortUrl: 'vowprintables.pl',
        cover: '/assets/images/projects/vowprintables.webp',
        accentColor: '#f778ba',
        role: 'Solo: design, code, infrastructure',
        stack: 'Angular 21 · Stripe',
        tech: ['Angular 21', 'TypeScript', 'Stripe', 'AWS Lambda', 'API Gateway', 'DynamoDB', 'Cognito', 'SES', 'S3', 'CloudFront', 'AWS SAM'],
        langs: [ANGULAR_21, AWS, STRIPE],
        terminal: {
          title: 'checkout flow',
          lines: [
            { kind: 'command', text: 'stripe trigger checkout.session.completed' },
            { kind: 'output', text: '› POST /webhook  signature verified' },
            { kind: 'output', text: '› order saved to DynamoDB' },
            { kind: 'success', text: 'Delivery email sent via Amazon SES' }
          ]
        }
      }
    ]
  },
  pages: {
    experience: {
      command: 'git log --all --author=krzysztof',
      title: 'Experience',
      intro: 'Four years on lot.com at LOT Polish Airlines, and a serverless contract alongside it since 2023.',
      stats: [
        { value: '4+ yrs', label: 'Angular on lot.com' },
        { value: 'Owner', label: 'A/B testing on lot.com' },
        { value: 'AWS', label: 'serverless, after hours' }
      ]
    },
    projects: {
      command: 'ls -la ~/projects',
      title: 'Projects',
      intro: "Work I've shipped for LOT Polish Airlines and Lincoms, and products I build on my own, end to end.",
      stats: [
        { value: 'lot.com', label: 'booking engine, live' },
        { value: 'AWS', label: 'serverless back ends' },
        { value: 'Solo', label: 'products, end to end' }
      ]
    }
  },
  statusBar: {
    branch: 'main',
    status: 'deployed',
    items: ['Angular 21', 'WCAG 2.1 AA'],
    region: 'eu-north-1 · CloudFront',
    copyright: '© 2026 Krzysztof Szkudlarek'
  }
};
